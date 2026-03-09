import React, { useState } from 'react';
import { 
  Bell, Search, LayoutDashboard, Users, FileText, Settings, 
  Store, ChevronsUpDown, TrendingUp, TrendingDown, MoreHorizontal,
  LogOut
} from 'lucide-react';

// Reusable Status Pill
const StatusPill = ({ status }) => {
  const styles = {
    COMPLETED: 'text-[#10b981] bg-[#10b981]/10',
    PARTIAL: 'text-[#d97706] bg-[#d97706]/10',
    FAILED: 'text-[#e11d48] bg-[#e11d48]/10'
  };

  return (
    <span className={`px-2.5 h-6 inline-flex items-center justify-center rounded-full text-[10px] font-bold tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
};

export default function SkyblueDashboard({ onLogout }) {
  const [activeNav, setActiveNav] = useState('Overview');

  // Sidebar Component
  const Sidebar = () => (
    <aside className="w-[280px] h-screen fixed left-0 top-0 bg-white border-r border-[#f1f5f9] flex flex-col z-20 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Logo Area */}
      <div className="h-20 px-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#075985] rounded-xl flex items-center justify-center shadow-lg">
          <Store className="w-5 h-5 text-white" />
        </div>
        <span className="text-[#1a1a1a] text-xl font-bold tracking-tight">EnterpriseOS</span>
      </div>

      {/* Store Switcher */}
      <div className="px-4 py-4">
        <button className="w-full bg-slate-50 border border-slate-100 p-3 rounded-2xl flex items-center justify-between hover:bg-slate-100 transition-colors active:scale-98">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#075985] rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">NY</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Active Hub</span>
              <span className="text-[#1a1a1a] text-sm font-bold">New York Central</span>
            </div>
          </div>
          <ChevronsUpDown className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Nav Links */}
      <div className="flex-1 px-4 py-4 overflow-y-auto">
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8] mb-4 px-3">Main Menu</div>
        <nav className="space-y-1">
          {[
            { icon: LayoutDashboard, label: 'Overview' },
            { icon: Users, label: 'Customers' },
            { icon: FileText, label: 'Reports' },
            { icon: Settings, label: 'Settings' }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-2xl font-medium transition-all ${
                activeNav === item.label
                  ? 'bg-[#075985] text-white shadow-[0_4px_14px_0_rgba(7,89,133,0.2)]'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-[#075985]'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      
      {/* Logout */}
      <div className="p-4 border-t border-[#f1f5f9]">
         <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl font-medium text-slate-500 hover:bg-rose-50 hover:text-[#e11d48] transition-all">
           <LogOut className="w-5 h-5" />
           <span className="text-sm">Sign Out</span>
         </button>
      </div>
    </aside>
  );

  // Main Header Component
  const Header = () => (
    <header className="h-20 bg-[#F9F9FB] flex items-center justify-between px-8 sticky top-0 z-10 font-['Plus_Jakarta_Sans',sans-serif]">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1a1a1a]">{activeNav}</h1>
        <p className="text-sm text-slate-500 font-medium">Manage and monitor your business operations.</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative w-[320px] hidden md:block">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search operations..." 
            className="w-full bg-white border border-slate-200 rounded-full py-2.5 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/20 focus:border-[#0ea5e9] transition-all"
          />
        </div>
        
        <button className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 hover:bg-slate-50 transition-colors">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-[#e11d48] rounded-full ring-2 ring-white"></span>
        </button>

        <button className="w-10 h-10 bg-[#075985] rounded-full text-white font-bold flex items-center justify-center shadow-lg border-2 border-white">
          JD
        </button>
      </div>
    </header>
  );

  // KPI Grid Component
  const KPIGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Target Card (Deep Sky Blue) */}
      <div className="bg-gradient-to-br from-[#075985] to-[#0ea5e9] p-6 rounded-[24px] text-white shadow-[0_4px_20px_-2px_rgba(7,89,133,0.3)]">
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-200 mb-2">Monthly Target</div>
        <div className="text-3xl font-bold tracking-tight mb-6">$842.5K</div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-sky-100">
            <span>Progress to goal</span>
            <span>82%</span>
          </div>
          <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: '82%' }}></div>
          </div>
        </div>
      </div>

      {/* Standard Cards */}
      {[
        { title: 'Total Revenue', value: '$248.9K', trend: '+12.5%', isUp: true },
        { title: 'Active Orders', value: '1,429', trend: '+5.2%', isUp: true },
        { title: 'Avg. Processing', value: '2.4 Days', trend: '-1.1%', isUp: false },
      ].map((kpi, i) => (
        <div key={i} className="bg-white p-6 rounded-[24px] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03),0_2px_8px_-2px_rgba(0,0,0,0.02)] border border-[#f1f5f9] flex flex-col justify-between hover:border-slate-200 transition-colors cursor-default">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8] mb-2">{kpi.title}</div>
          <div className="text-3xl font-bold tracking-tight text-[#1a1a1a]">{kpi.value}</div>
          
          <div className={`mt-4 flex items-center gap-1 text-sm font-bold ${kpi.isUp ? 'text-[#10b981]' : 'text-[#e11d48]'}`}>
            {kpi.isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{kpi.trend} vs last month</span>
          </div>
        </div>
      ))}
    </div>
  );

  // Data Table Component
  const DataTable = () => {
    const data = [
      { id: 'ORD-9981', client: 'Acme Corp', amount: '$4,200.00', date: 'Oct 24, 2024', status: 'COMPLETED' },
      { id: 'ORD-9982', client: 'Globex Inc', amount: '$1,850.50', date: 'Oct 23, 2024', status: 'PARTIAL' },
      { id: 'ORD-9983', client: 'Soylent Ltd', amount: '$9,120.00', date: 'Oct 23, 2024', status: 'COMPLETED' },
      { id: 'ORD-9984', client: 'Initech', amount: '$345.00', date: 'Oct 21, 2024', status: 'FAILED' },
      { id: 'ORD-9985', client: 'Umbrella Corp', amount: '$12,400.00', date: 'Oct 20, 2024', status: 'COMPLETED' },
    ];

    return (
      <div className="bg-white rounded-[32px] overflow-hidden shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03),0_2px_8px_-2px_rgba(0,0,0,0.02)] border border-[#f1f5f9] font-['Plus_Jakarta_Sans',sans-serif]">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#1a1a1a]">Recent Transactions</h2>
          <button className="text-sm font-bold text-[#0284c7] hover:text-[#075985] transition-colors">View All</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8fafc]">
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Order ID</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Client</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Amount</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Date</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Status</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8] text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                  <td className="py-5 px-6 font-bold text-sm text-[#1a1a1a]">{row.id}</td>
                  <td className="py-5 px-6 font-medium text-sm text-slate-600">{row.client}</td>
                  <td className="py-5 px-6 font-medium text-sm text-slate-600 tabular-nums">{row.amount}</td>
                  <td className="py-5 px-6 font-medium text-sm text-slate-500">{row.date}</td>
                  <td className="py-5 px-6"><StatusPill status={row.status} /></td>
                  <td className="py-5 px-6 text-right">
                    <button className="text-slate-400 hover:text-[#0284c7] transition-colors p-1 rounded-full hover:bg-sky-50 opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F9F9FB] flex animate-fade-in relative z-50">
      <Sidebar />
      <div className="flex-1 ml-[280px]">
        <Header />
        <main className="p-8 max-w-7xl mx-auto">
          {activeNav === 'Overview' && (
            <>
               <KPIGrid />
               <DataTable />
            </>
          )}
          {activeNav !== 'Overview' && (
            <div className="bg-white rounded-[32px] p-24 text-center shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03)] border border-[#f1f5f9]">
               <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 mb-6">
                 <LayoutDashboard className="w-8 h-8" />
               </div>
               <h2 className="text-2xl font-bold text-[#1a1a1a] mb-2">{activeNav} Area</h2>
               <p className="text-slate-500 font-medium">This section is currently under construction.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
