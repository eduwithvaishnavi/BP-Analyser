import React, { useState } from 'react';
import { 
  Bell, Search, LayoutDashboard, Users, FileText, Settings, 
  Store, ChevronsUpDown, TrendingUp, TrendingDown, MoreHorizontal,
  LogOut, HeartPulse
} from 'lucide-react';

// Reusable Status Pill
const StatusPill = ({ status }) => {
  const styles = {
    STABLE: 'text-[#10b981] bg-[#10b981]/10',
    WATCH: 'text-[#d97706] bg-[#d97706]/10',
    CRITICAL: 'text-[#e11d48] bg-[#e11d48]/10'
  };

  return (
    <span className={`px-2.5 h-6 inline-flex items-center justify-center rounded-full text-[10px] font-bold tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
};

export default function ProfessionalDashboard({ onLogout }) {
  const [activeNav, setActiveNav] = useState('Overview');

  // Sidebar Component
  const Sidebar = () => (
    <aside className="w-[280px] h-screen fixed left-0 top-0 bg-white border-r border-[#f1f5f9] flex flex-col z-20 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Logo Area */}
      <div className="h-20 px-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#4c0519] rounded-xl flex items-center justify-center shadow-lg">
          <HeartPulse className="w-5 h-5 text-white" />
        </div>
        <span className="text-[#1a1a1a] text-xl font-bold tracking-tight">BP Analyzer AI</span>
      </div>

      {/* Ward Switcher */}
      <div className="px-4 py-4">
        <button className="w-full bg-slate-50 border border-slate-100 p-3 rounded-2xl flex items-center justify-between hover:bg-slate-100 transition-colors active:scale-98">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#4c0519] rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">WA</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Active Ward</span>
              <span className="text-[#1a1a1a] text-sm font-bold">Cardiology Wing A</span>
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
            { icon: Users, label: 'Patients' },
            { icon: FileText, label: 'ML Predictions' },
            { icon: Settings, label: 'Settings' }
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-2xl font-medium transition-all ${
                activeNav === item.label
                  ? 'bg-[#4c0519] text-white shadow-[0_4px_14px_0_rgba(76,5,25,0.2)]'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-[#4c0519]'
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
        <p className="text-sm text-slate-500 font-medium">Predictive cohort monitoring and stratification.</p>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button className="bg-[#4c0519] hover:bg-[#9f1239] text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-md transition-colors whitespace-nowrap">
          <HeartPulse className="w-4 h-4" />
          Calculate BP
        </button>

        <div className="relative w-[320px] hidden md:block">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search patients, risk profiles..." 
            className="w-full bg-white border border-slate-200 rounded-full py-2.5 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#9f1239]/20 focus:border-[#9f1239] transition-all"
          />
        </div>
        
        <button className="relative w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 hover:bg-slate-50 transition-colors">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-[#e11d48] rounded-full ring-2 ring-white"></span>
        </button>

        <button className="w-10 h-10 bg-[#4c0519] rounded-full text-white font-bold flex items-center justify-center shadow-lg border-2 border-white">
          DR
        </button>
      </div>
    </header>
  );

  // KPI Grid Component
  const KPIGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Target Card (Deep Maroon) */}
      <div className="bg-gradient-to-br from-[#4c0519] to-[#9f1239] p-6 rounded-[24px] text-white shadow-[0_4px_20px_-2px_rgba(76,5,25,0.3)]">
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-200 mb-2">Model Accuracy</div>
        <div className="text-3xl font-bold tracking-tight mb-6">92.4%</div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-rose-100">
            <span>Precision in critical events</span>
            <span>High</span>
          </div>
          <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: '92%' }}></div>
          </div>
        </div>
      </div>

      {/* Standard Cards */}
      {[
        { title: 'Active Patients Monitored', value: '1,248', trend: '+4.2%', isUp: true },
        { title: 'Urgent ML Alerts (24h)', value: '14', trend: '-2.1%', isUp: false },
        { title: 'Avg Cohort Systolic', value: '128', trend: '-1.5 mmHg', isUp: false },
      ].map((kpi, i) => (
        <div key={i} className="bg-white p-6 rounded-[24px] shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03),0_2px_8px_-2px_rgba(0,0,0,0.02)] border border-[#f1f5f9] flex flex-col justify-between hover:border-slate-200 transition-colors cursor-default">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8] mb-2">{kpi.title}</div>
          <div className="text-3xl font-bold tracking-tight text-[#1a1a1a]">{kpi.value}</div>
          
          <div className={`mt-4 flex items-center gap-1 text-sm font-bold ${kpi.isUp ? 'text-[#10b981]' : 'text-[#e11d48]'}`}>
            {kpi.isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{kpi.trend} vs last week</span>
          </div>
        </div>
      ))}
    </div>
  );

  // Data Table Component
  const DataTable = () => {
    const data = [
      { id: 'PT-1042', client: 'J. Smith', amount: '168/102', date: 'Rising (+12%)', status: 'CRITICAL', conf: '94%' },
      { id: 'PT-0876', client: 'A. Patel', amount: '145/92', date: 'Spiking Volatility', status: 'WATCH', conf: '88%' },
      { id: 'PT-2231', client: 'S. Connor', amount: '124/80', date: 'Improving (-5%)', status: 'STABLE', conf: '91%' },
      { id: 'PT-3120', client: 'R. Davis', amount: '158/98', date: 'Sustained High', status: 'CRITICAL', conf: '96%' },
      { id: 'PT-0914', client: 'M. Chang', amount: '118/75', date: 'Normalizing', status: 'STABLE', conf: '89%' },
    ];

    return (
      <div className="bg-white rounded-[32px] overflow-hidden shadow-[0_4px_20px_-2px_rgba(0,0,0,0.03),0_2px_8px_-2px_rgba(0,0,0,0.02)] border border-[#f1f5f9] font-['Plus_Jakarta_Sans',sans-serif]">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#1a1a1a]">Live ML Predictions</h2>
          <button className="text-sm font-bold text-[#9f1239] hover:text-[#4c0519] transition-colors">View All Cohorts</button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8fafc]">
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Patient ID</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Patient</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Current BP</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Predicted 24h Trend</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">ML Confidence</th>
                <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94a3b8]">Risk Status</th>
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
                  <td className="py-5 px-6 font-medium text-sm text-slate-500">{row.conf}</td>
                  <td className="py-5 px-6"><StatusPill status={row.status} /></td>
                  <td className="py-5 px-6 text-right">
                    <button className="text-slate-400 hover:text-[#9f1239] transition-colors p-1 rounded-full hover:bg-rose-50 opacity-0 group-hover:opacity-100 focus:opacity-100">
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
