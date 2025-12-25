
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingBag, Search, Briefcase, Info, X, Check } from 'lucide-react';
import { MOCK_SERVICES } from '../constants';
import { ServiceModel } from '../types';

const ServiceCatalog: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedService, setSelectedService] = useState<ServiceModel | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const categories = ['All', ...Array.from(new Set(MOCK_SERVICES.map(s => s.category)))];
  const filteredServices = selectedCategory === 'All' 
    ? MOCK_SERVICES 
    : MOCK_SERVICES.filter(s => s.category === selectedCategory);

  const handleRequestService = (service: ServiceModel) => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Persist to "Dashboard"
      localStorage.setItem('last_service_request', service.title);
      
      setTimeout(() => {
        setIsSuccess(false);
        setSelectedService(null);
        navigate('/'); // Go back to see the new activity
      }, 1500);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative">
      <header className="bg-white border-b px-4 py-5 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-full">
            <ChevronLeft size={24} />
          </button>
          <h2 className="font-bold text-slate-900 ml-2">Service Hub</h2>
        </div>
        <button className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-xl text-slate-400 relative">
          <ShoppingBag size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white"></span>
        </button>
      </header>

      <div className="bg-white p-6 space-y-4 shadow-sm">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="What license do you need?"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                selectedCategory === cat 
                  ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-lg shadow-slate-200' 
                  : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="p-6 flex-1">
        <div className="grid grid-cols-2 gap-4">
          {filteredServices.map(service => (
            <div 
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm hover:border-blue-400 hover:-translate-y-1 transition-all cursor-pointer flex flex-col h-full group"
            >
              <div className="bg-slate-50 rounded-2xl aspect-square mb-4 flex items-center justify-center text-slate-300 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                <Briefcase size={32} />
              </div>
              <div className="flex-1">
                <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                  {service.category}
                </span>
                <h3 className="font-bold text-slate-900 text-sm mt-3 line-clamp-2 leading-tight">
                  {service.title}
                </h3>
              </div>
              <p className="text-slate-900 font-black text-sm mt-4">
                AED {service.basePrice.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </main>

      {selectedService && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/40 backdrop-blur-sm flex items-end">
          <div className="bg-white w-full rounded-t-[40px] p-8 animate-slide-up relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8"></div>
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute right-8 top-8 w-10 h-10 flex items-center justify-center bg-slate-50 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="mb-8">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">{selectedService.category}</span>
              <h2 className="text-3xl font-black text-slate-900 mt-3 tracking-tight">{selectedService.title}</h2>
              <p className="text-slate-900 font-black text-2xl mt-2 tracking-tighter">AED {selectedService.basePrice.toLocaleString()}</p>
            </div>

            <div className="space-y-8 pb-32">
              <section>
                <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  Overview
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed">{selectedService.description}</p>
              </section>

              {selectedService.requiresExternalApproval && (
                <div className="bg-amber-50 border border-amber-100 rounded-3xl p-5 flex gap-4 items-center">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-amber-500 shadow-sm shrink-0">
                    <Info size={20} />
                  </div>
                  <p className="text-xs text-amber-800 leading-relaxed font-bold">
                    This setup requires approval from the Ministry/Authority. Expect +5 working days.
                  </p>
                </div>
              )}

              <section>
                <h4 className="font-bold text-slate-900 mb-4">Required Documents</h4>
                <div className="grid grid-cols-1 gap-3">
                  {selectedService.requirements.map((req, i) => (
                    <div key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="text-sm text-slate-700 font-bold">{req}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white via-white to-transparent pt-12">
              <button 
                onClick={() => handleRequestService(selectedService)}
                disabled={isSubmitting || isSuccess}
                className={`w-full h-16 rounded-3xl font-black text-white shadow-xl transition-all flex items-center justify-center gap-2 ${
                  isSuccess ? 'bg-green-500 shadow-green-100' : 'bg-[#0F172A] shadow-slate-300 hover:bg-slate-800'
                }`}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                ) : isSuccess ? (
                  <><Check size={24} /> Request Submitted</>
                ) : (
                  "Initiate Application"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default ServiceCatalog;
