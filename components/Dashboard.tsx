
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, LayoutDashboard, Building2, FileText, Users, 
  Receipt, Landmark, FolderLock, CreditCard, Settings,
  Clock, CheckCircle2, AlertCircle, Send, Sparkles,
  ChevronRight, ExternalLink, Activity, Target, ShieldCheck
} from 'lucide-react';
import { User, ComplianceCard, OngoingProcess } from '../types';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [aiInput, setAiInput] = useState('');

  const complianceCards: ComplianceCard[] = [
    { id: '1', title: 'License Renewal', status: 'Upcoming', description: 'Due in 45 days', dueDate: '21 Nov 2025', actionText: 'Prepare Renewal' },
    { id: '2', title: 'VAT Filing (Q4)', status: 'On Track', description: 'Due in 80 days', dueDate: '28 Jan 2026', actionText: 'Upload Documents' },
    { id: '3', title: 'Corporate Tax', status: 'Completed', description: 'Registered', dueDate: 'Next filing in 2026', actionText: 'View Details' },
    { id: '4', title: 'Visa Status', status: 'Action Required', description: '1 Visa Expiring', dueDate: 'Fatima Al-Mansoori (25 days)', actionText: 'Initiate Renewal' },
  ];

  const ongoingProcesses: OngoingProcess[] = [
    { id: 'p1', title: '"Innovate Tech FZCO" Setup', status: 'Completed on 15 Sep 2025', date: 'Sep 15', type: 'setup', progress: 100 },
    { id: 'p2', title: "Ahmed's Investor Visa Stamping", status: 'Step 3 of 5: Medical Test', date: 'Ongoing', type: 'visa', progress: 60 },
    { id: 'p3', title: 'Bank Account Opening', status: 'Pending required documents', date: 'Pending', type: 'bank', progress: 20 },
  ];

  const operationalMetrics = [
    { label: 'Service SLA', value: '98%', icon: <Activity size={14} />, color: 'text-green-500' },
    { label: 'Compliance Accuracy', value: '99.9%', icon: <ShieldCheck size={14} />, color: 'text-blue-500' },
    { label: 'Process Efficiency', value: '85%', icon: <Target size={14} />, color: 'text-purple-500' },
  ];

  const navItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={18} />, active: true, path: '/' },
    { label: 'Company Details', icon: <Building2 size={18} />, path: '/company' },
    { label: 'Licenses & Renewals', icon: <FileText size={18} />, path: '/services' },
    { label: 'Visas', icon: <Users size={18} />, path: '/visas' },
    { label: 'VAT Filings', icon: <Receipt size={18} />, path: '/tax' },
    { label: 'Corporate Tax', icon: <Landmark size={18} />, path: '/tax' },
    { label: 'Accounting & VAT', icon: <Receipt size={18} />, path: '/accounting' },
    { label: 'Document Vault', icon: <FolderLock size={18} />, path: '/documents' },
    { label: 'Billing', icon: <CreditCard size={18} />, path: '/billing' },
    { label: 'Settings', icon: <Settings size={18} />, path: '/settings' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col hidden lg:flex">
        <div className="p-8">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            <h1 className="text-xl font-black text-blue-600 tracking-tight">UAE Business Hub</h1>
          </div>
          
          <nav className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Main Navigation</p>
            {navItems.slice(0, 1).map((item) => (
              <button key={item.label} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-600 font-bold text-sm">
                {item.icon} {item.label}
              </button>
            ))}
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-6 mb-4 px-2">My Business</p>
            {navItems.slice(1, 4).map((item) => (
              <button key={item.label} onClick={() => navigate(item.path)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 transition-all font-medium text-sm">
                {item.icon} {item.label}
              </button>
            ))}
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-6 mb-4 px-2">Compliance</p>
            {navItems.slice(4, 7).map((item) => (
              <button key={item.label} onClick={() => item.path && navigate(item.path)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 transition-all font-medium text-sm">
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-slate-100">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all font-medium text-sm">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-20 px-8 py-5 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Welcome back, Ahmed!</h2>
            <div className="flex items-center gap-4 mt-1">
              {operationalMetrics.map((m, i) => (
                <div key={i} className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-50 rounded-md border border-slate-100">
                  <span className={m.color}>{m.icon}</span>
                  <span className="text-[9px] font-black uppercase tracking-tighter text-slate-400">{m.label}:</span>
                  <span className="text-[10px] font-black text-slate-700">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-all">
              <span className="relative">
                <AlertCircle size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
              </span>
            </button>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">A</div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-8">
          {/* Compliance Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceCards.map((card) => (
              <div key={card.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-slate-700 text-sm leading-tight max-w-[100px]">{card.title}</h3>
                  <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-md tracking-wider ${
                    card.status === 'Action Required' ? 'bg-red-50 text-red-600' :
                    card.status === 'Upcoming' ? 'bg-amber-50 text-amber-600' :
                    card.status === 'On Track' ? 'bg-green-50 text-green-600' :
                    'bg-slate-50 text-slate-600'
                  }`}>
                    {card.status}
                  </span>
                </div>
                <div className="mb-6">
                  <p className="text-xl font-black text-slate-900 tracking-tighter">{card.description}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">on {card.dueDate}</p>
                </div>
                <button className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                  card.status === 'Action Required' ? 'bg-red-600 text-white shadow-lg shadow-red-100' :
                  card.status === 'Completed' ? 'bg-slate-100 text-slate-600' :
                  'bg-blue-600 text-white shadow-lg shadow-blue-100'
                }`}>
                  {card.actionText}
                </button>
              </div>
            ))}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* AI Assistant Widget */}
            <section className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-blue-100 rounded-[35px] p-8 shadow-xl shadow-blue-50/50 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 tracking-tight">Smart Setup AI</h3>
                      <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">Assistant</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium mb-8">
                    Get instant answers for your business setup and compliance questions.
                  </p>
                  <div className="relative group">
                    <input 
                      type="text" 
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && navigate('/chat')}
                      placeholder="e.g., How do I sponsor family?"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all group-hover:bg-white"
                    />
                    <button 
                      onClick={() => navigate('/chat')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-all"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-slate-900 rounded-[35px] p-8 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-all">
                  <Landmark size={80} />
                </div>
                <h3 className="text-xl font-black tracking-tight relative z-10">Expand your Reach</h3>
                <p className="text-xs text-slate-400 mt-2 mb-8 relative z-10">Access corporate banking and specialized trade licenses instantly.</p>
                <button 
                  onClick={() => navigate('/services')}
                  className="bg-white text-slate-900 px-6 py-3 rounded-2xl text-xs font-black flex items-center gap-2 hover:bg-blue-50 transition-all active:scale-95"
                >
                  Browse Hub <ChevronRight size={16} />
                </button>
              </div>
            </section>

            {/* Ongoing Processes */}
            <section className="lg:col-span-8 bg-white border border-slate-200 rounded-[40px] p-10 shadow-sm h-full">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Ongoing Processes</h3>
                <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline">View All</button>
              </div>
              
              <div className="space-y-10">
                {ongoingProcesses.map((process) => (
                  <div key={process.id} className="flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      process.progress === 100 ? 'bg-green-50 text-green-500' : 'bg-blue-50 text-blue-500'
                    }`}>
                      {process.progress === 100 ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-bold text-slate-900 text-base">{process.title}</h4>
                          <p className={`text-xs mt-1 font-medium ${process.progress === 100 ? 'text-green-600' : 'text-slate-500'}`}>
                            {process.status}
                          </p>
                        </div>
                        <button className="text-xs font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest flex items-center gap-1">
                          {process.progress === 100 ? 'View' : process.progress === 20 ? 'Upload' : 'Track'}
                          <ExternalLink size={12} />
                        </button>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            process.progress === 100 ? 'bg-green-500' : 'bg-blue-600'
                          }`}
                          style={{ width: `${process.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 pt-10 border-t border-slate-50">
                <div className="bg-slate-50 rounded-3xl p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400">
                      <FolderLock size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900 uppercase tracking-tighter">Your Document Vault</p>
                      <p className="text-[10px] text-slate-500 font-medium">12 active files encrypted and ready.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate('/documents')}
                    className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all"
                  >
                    Open Vault
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
