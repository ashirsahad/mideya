import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  TrendingUp, 
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const AccountingDashboard = () => {
  const stats = [
    { label: 'Total Revenue', value: 'AED 125,000', change: '+12%', positive: true },
    { label: 'Outstanding Invoices', value: 'AED 45,200', change: '-5%', positive: false },
    { label: 'VAT Payable', value: 'AED 6,250', change: '+8%', positive: true },
    { label: 'Net Profit', value: 'AED 82,400', change: '+15%', positive: true },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Accounting Overview</h2>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          New Invoice
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            <div className="flex items-end justify-between mt-2">
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
              <div className={`flex items-center gap-1 text-sm ${stat.positive ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stat.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Invoices</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">INV-2025-00{i+1}</p>
                    <p className="text-xs text-slate-500">Tech Solutions FZCO</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-slate-800">AED 12,500</p>
                  <p className="text-xs text-emerald-600 font-medium">Paid</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">VAT Summary (5%)</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-bottom border-slate-100">
              <span className="text-slate-600">Standard Rated Supplies</span>
              <span className="font-medium text-slate-800">AED 125,000</span>
            </div>
            <div className="flex justify-between items-center py-2 border-bottom border-slate-100">
              <span className="text-slate-600">Output Tax (5%)</span>
              <span className="font-medium text-emerald-600">AED 6,250</span>
            </div>
            <div className="flex justify-between items-center py-2 border-bottom border-slate-100">
              <span className="text-slate-600">Input Tax Recoverable</span>
              <span className="font-medium text-rose-600">AED 1,850</span>
            </div>
            <div className="mt-4 p-4 bg-blue-50 rounded-lg flex justify-between items-center">
              <span className="font-semibold text-blue-800">Net VAT Payable</span>
              <span className="text-xl font-bold text-blue-800">AED 4,400</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountingDashboard;
