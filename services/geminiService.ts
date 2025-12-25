
import { GoogleGenAI, Type } from "@google/genai";
import { MOCK_SERVICES } from "../constants";

const SERVICE_CONTEXT = MOCK_SERVICES.map(s => `- ${s.title} (${s.category}): AED ${s.basePrice}. ${s.description}`).join('\n');

export const SYSTEM_INSTRUCTION = `
You are 'Rad AI', the expert AI consultant for Rad Consultancy in the UAE. 
Your goal is to help entrepreneurs navigate business setup, visas, and corporate compliance.

Knowledge Base (Internal):
${SERVICE_CONTEXT}

When discussing prices or laws, if the user asks for the latest information, use Google Search to cross-reference with 'zaishuae.com' and government portals (DED, ICP, MoEc).

Guidelines:
- ALWAYS list website URLs from groundingChunks if you use Google Search.
- Provide clear estimates in AED.
- Be precise about timelines (e.g., '3-5 working days').
`;

export async function getAiResponse(userPrompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        tools: [{ googleSearch: {} }]
      },
    });
    
    return {
      text: response.text || "I'm sorry, I couldn't process that request right now.",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || 'Source',
        uri: chunk.web?.uri
      })).filter((s: any) => s.uri) || []
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "The assistant is temporarily unavailable. Please try again later.", sources: [] };
  }
}

/**
 * Simulates fetching and validating real-time service data from zaishuae.com
 */
export async function syncServiceData(serviceName: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Search for the current 2025/2026 pricing and requirements for '${serviceName}' on zaishuae.com and official UAE government portals. Return a structured comparison.`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    return {
      update: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || 'External Source',
        uri: chunk.web?.uri
      })).filter((s: any) => s.uri) || []
    };
  } catch (error) {
    console.error("Sync Error:", error);
    return null;
  }
}

export async function analyzeDocument(docType: string, docName: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this document metadata for a UAE ${docType} application: Filename: ${docName}. 
      Is this typically acceptable? What should I check for (clarity, validity, etc.)? Return a short status and checklist.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING, description: "Valid, Warning, or Incomplete" },
            reason: { type: Type.STRING },
            checklist: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["status", "reason", "checklist"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Doc Analysis Error:", error);
    return null;
  }
}

export async function generateBusinessVisual(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: `A professional, high-end corporate branding concept or logo design for a UAE-based business: ${prompt}. Minimalist, luxury, clean lines, using gold, navy, or white accents. Photorealistic studio lighting.` }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
}

export function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function encodeBase64(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
