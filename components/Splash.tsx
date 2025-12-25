
import React from 'react';
import { Rocket } from 'lucide-react';

const Splash: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-[#0F172A] flex flex-col items-center justify-center text-white p-6 transition-all duration-500">
      <div className="animate-bounce">
        <Rocket size={80} className="text-blue-400" />
      </div>
      <h1 className="mt-8 text-3xl font-bold tracking-[0.2em]">RAD CONSULTANCY</h1>
      <p className="mt-3 text-white/70 tracking-widest text-sm">AI-POWERED BUSINESS SETUP</p>
      
      <div className="mt-16">
        <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default Splash;
