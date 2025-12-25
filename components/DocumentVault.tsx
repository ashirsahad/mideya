
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Download, Upload, FileText, Image as ImageIcon, Sparkles, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { MOCK_DOCUMENTS } from '../constants';
import { analyzeDocument } from '../services/geminiService';

const DocumentVault: React.FC = () => {
  const navigate = useNavigate();
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, any>>({});

  const handleAiScan = async (doc: any) => {
    setAnalyzingId(doc.id);
    const result = await analyzeDocument(doc.category, doc.title);
    if (result) {
      setResults(prev => ({ ...prev, [doc.id]: result }));
    }
    setAnalyzingId(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b px-4 py-5 flex items-center sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500">
          <ChevronLeft size={24} />
        </button>
        <h2 className="font-black text-slate-900 ml-2 tracking-tight">DOCUMENT VAULT</h2>
      </header>

      <main className="p-6 space-y-4 flex-1">
        <div className="bg-[#0F172A] text-white p-6 rounded-[30px] shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Compliance Health</p>
            <h3 className="text-2xl font-black mt-2">85% Ready</h3>
            <p className="text-xs text-slate-400 mt-2">3 documents require AI verification for the Golden Visa application.</p>
          </div>
        </div>

        <div className="flex justify-between items-end mb-4 px-1">
          <h3 className="font-black text-slate-900 text-lg tracking-tight">Corporate Files</h3>
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Verify All</span>
        </div>

        {MOCK_DOCUMENTS.map(doc => (
          <div key={doc.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm transition-all hover:border-blue-300">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${doc.type === 'pdf' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                {doc.type === 'pdf' ? <FileText size={24} /> : <ImageIcon size={24} />}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900 text-sm">{doc.title}</h4>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1">{doc.category} • {doc.fileSize}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleAiScan(doc)}
                  disabled={analyzingId === doc.id}
                  className={`p-3 rounded-xl transition-all ${results[doc.id] ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600 hover:scale-110'}`}
                >
                  {analyzingId === doc.id ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                </button>
                <button className="p-3 bg-slate-50 text-slate-400 rounded-xl"><Download size={18} /></button>
              </div>
            </div>

            {results[doc.id] && (
              <div className="mt-4 pt-4 border-t border-slate-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center gap-2 mb-2">
                  {results[doc.id].status === 'Valid' ? <CheckCircle2 size={14} className="text-green-500" /> : <AlertCircle size={14} className="text-amber-500" />}
                  <span className={`text-[10px] font-black uppercase tracking-widest ${results[doc.id].status === 'Valid' ? 'text-green-600' : 'text-amber-600'}`}>
                    AI Result: {results[doc.id].status}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{results[doc.id].reason}</p>
                <div className="flex flex-wrap gap-2">
                  {results[doc.id].checklist.map((item: string, i: number) => (
                    <span key={i} className="text-[9px] bg-slate-50 text-slate-500 px-2 py-1 rounded-md font-bold">{item}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </main>

      <button className="fixed bottom-8 right-6 bg-[#0F172A] text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 font-black text-sm hover:bg-slate-800 transition-all active:scale-95 z-20">
        <Upload size={20} /> UPLOAD FILE
      </button>
    </div>
  );
};

export default DocumentVault;
