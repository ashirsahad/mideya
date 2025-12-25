
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ChevronLeft, Bot, CheckCircle, Image as ImageIcon, Sparkles, Mic, MicOff, ExternalLink, Globe, Volume2 } from 'lucide-react';
import { ChatMessage } from '../types';
// Added SYSTEM_INSTRUCTION to the import list
import { getAiResponse, generateBusinessVisual, decodeBase64, encodeBase64, decodeAudioData, SYSTEM_INSTRUCTION } from '../services/geminiService';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { v4 as uuidv4 } from 'uuid';

interface ExtendedChatMessage extends ChatMessage {
  imageUrl?: string;
  sources?: { title: string; uri: string }[];
}

const Chat: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ExtendedChatMessage[]>([
    {
      id: '1',
      text: "Hi there! I'm Rad. 👋 Your expert UAE business consultant. I can help you find the right license, explain the latest regulations, or even generate a branding concept. What's on your mind?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Live API Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const activeSessionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const stopVoiceMode = () => {
    setIsVoiceActive(false);
    if (activeSessionRef.current) {
      activeSessionRef.current.close();
      activeSessionRef.current = null;
    }
    for (const source of sourcesRef.current) {
      source.stop();
    }
    sourcesRef.current.clear();
  };

  const startVoiceMode = async () => {
    try {
      setIsVoiceActive(true);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const base64Audio = encodeBase64(new Uint8Array(int16.buffer));
              // Use sessionPromise to ensure data is only sent after the connection is established.
              sessionPromise.then(session => {
                session.sendRealtimeInput({ 
                  media: { data: base64Audio, mimeType: 'audio/pcm;rate=16000' } 
                });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData) {
              const nextStartTime = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              const audioBuffer = await decodeAudioData(decodeBase64(audioData), outputCtx, 24000, 1);
              const source = outputCtx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputCtx.destination);
              source.addEventListener('ended', () => sourcesRef.current.delete(source));
              source.start(nextStartTime);
              nextStartTimeRef.current = nextStartTime + audioBuffer.duration;
              sourcesRef.current.add(source);
            }
            if (message.serverContent?.interrupted) {
              for (const s of sourcesRef.current) s.stop();
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onclose: () => setIsVoiceActive(false),
          onerror: (err) => {
            console.error("Live AI Error:", err);
            stopVoiceMode();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
          systemInstruction: SYSTEM_INSTRUCTION
        }
      });

      activeSessionRef.current = await sessionPromise;
      
    } catch (err) {
      console.error("Failed to start voice:", err);
      setIsVoiceActive(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: ExtendedChatMessage = {
      id: uuidv4(),
      text: input,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const lowerInput = input.toLowerCase();
    
    if (lowerInput.startsWith('logo') || lowerInput.includes('visualize') || lowerInput.includes('design')) {
      const imageUrl = await generateBusinessVisual(input);
      setMessages(prev => [...prev, {
        id: uuidv4(),
        text: imageUrl ? "Here is your business identity draft:" : "Image generation failed.",
        isUser: false,
        timestamp: new Date(),
        imageUrl: imageUrl || undefined
      }]);
      setIsTyping(false);
      return;
    }

    const { text, sources } = await getAiResponse(input);
    
    // Auto-detection of license types
    let recommendation;
    if (lowerInput.includes("marketing")) {
      recommendation = { title: "Media License", jurisdiction: "SHAMS", estimated_cost: "AED 12,500", features: ["Fast Setup", "Remote"] };
    }

    setMessages(prev => [...prev, {
      id: uuidv4(),
      text,
      isUser: false,
      timestamp: new Date(),
      recommendation: recommendation as any,
      sources
    }]);
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <header className="bg-white border-b px-4 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-full">
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${isVoiceActive ? 'bg-red-500 animate-pulse text-white' : 'bg-[#0F172A] text-blue-400'}`}>
              {isVoiceActive ? <Volume2 size={22} /> : <Bot size={22} />}
            </div>
            <div>
              <h2 className="font-bold text-slate-900 leading-tight">Rad AI Consultant</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {isVoiceActive ? 'Voice Conversation Live' : 'Expert Support Ready'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
            <div className="max-w-[85%]">
              <div className={`p-4 rounded-2xl text-sm shadow-sm ${msg.isUser ? 'bg-[#0F172A] text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none'}`}>
                {msg.text}
                {msg.imageUrl && <img src={msg.imageUrl} className="mt-4 rounded-xl border border-slate-100 shadow-sm" alt="Business visual" />}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-50 flex flex-wrap gap-2">
                    {msg.sources.map((s, i) => (
                      <a key={i} href={s.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded text-[10px] text-blue-600 font-bold border border-slate-100">
                        <Globe size={10} /> {s.title.slice(0, 15)}...
                      </a>
                    ))}
                  </div>
                )}
              </div>
              {msg.recommendation && (
                <div className="mt-3 bg-white border border-blue-100 rounded-3xl p-5 shadow-lg relative overflow-hidden">
                  <div className="relative z-10">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">System Recommendation</span>
                    <h4 className="font-bold text-slate-900 text-lg mt-1">{msg.recommendation.title}</h4>
                    <p className="text-sm font-bold text-slate-900 mt-2">{msg.recommendation.estimated_cost}</p>
                    <button onClick={() => navigate('/services')} className="mt-4 w-full bg-[#0F172A] text-white py-3 rounded-xl text-xs font-bold shadow-md hover:bg-slate-800 transition-all">Start Application</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && <div className="text-xs text-slate-400 font-bold px-4 animate-pulse">Rad AI is thinking...</div>}
      </div>

      <div className="p-4 bg-white border-t pb-10">
        <div className="flex gap-3">
          <button 
            onClick={isVoiceActive ? stopVoiceMode : startVoiceMode}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isVoiceActive ? 'bg-red-500 text-white shadow-xl shadow-red-100' : 'bg-slate-100 text-slate-500'}`}
          >
            {isVoiceActive ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
          <div className="flex-1 flex gap-2 bg-slate-100 rounded-2xl px-4 py-1 items-center">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isVoiceActive ? "Listening to your voice..." : "Type your query here..."}
              className="flex-1 bg-transparent border-none outline-none text-sm py-3"
            />
            <button onClick={handleSend} className="p-2 text-blue-600"><Send size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
