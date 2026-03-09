import React, { useMemo, useState } from 'react';
import {
  Activity,
  Bell,
  CalendarClock,
  ChevronRight,
  ClipboardList,
  HeartPulse,
  Moon,
  Search,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Sun,
  Target,
  TrendingDown,
  TrendingUp,
  Users,
  Waves,
} from 'lucide-react';
import { StatsGrid } from './StatsGrid';
import { TerminalWidget } from './TerminalWidget';
import { HardwarePulse } from './HardwarePulse';
import { RippleButton } from './RippleButton';
import { NewsCenter } from './NewsCenter';
import { cn } from '../../utils';
import AnalysisModule from '../AnalysisModule';

const tabs = ['Overview', 'Analytics', 'Patients', 'News', 'Settings'];
const cohortRiskRows = [
  { patient: 'Patient 1042', systolic: 168, diastolic: 106, pulse: 92, risk: 'Urgent', adherence: 'Low', trend: 'Rising', note: 'Three elevated evening readings and missed medication logs.' },
  { patient: 'Patient 0876', systolic: 156, diastolic: 98, pulse: 88, risk: 'High', adherence: 'Medium', trend: 'Volatile', note: 'High morning variability after dosage adjustment.' },
  { patient: 'Patient 2231', systolic: 149, diastolic: 94, pulse: 80, risk: 'High', adherence: 'High', trend: 'Stable', note: 'Improving after seven-day remote coaching plan.' },
  { patient: 'Patient 3120', systolic: 142, diastolic: 90, pulse: 77, risk: 'Moderate', adherence: 'Low', trend: 'Rising', note: 'Late-night spikes align with poor sleep reports.' },
  { patient: 'Patient 0914', systolic: 136, diastolic: 86, pulse: 72, risk: 'Moderate', adherence: 'High', trend: 'Falling', note: 'Home readings normalizing after sodium intake intervention.' },
  { patient: 'Patient 4478', systolic: 128, diastolic: 82, pulse: 70, risk: 'Low', adherence: 'High', trend: 'Stable', note: 'At-home and clinic readings are now aligned.' },
];

const careQueue = [
  { id: 'A1', patient: 'Patient 1042', focus: 'Urgent review', summary: 'Escalate to clinician in the next 30 minutes.' },
  { id: 'A2', patient: 'Patient 0876', focus: 'Medication follow-up', summary: 'Confirm dosage tolerance and morning intake.' },
  { id: 'A3', patient: 'Patient 3120', focus: 'Behavioral coaching', summary: 'Review sleep hygiene and evening caffeine intake.' },
  { id: 'A4', patient: 'Patient 2231', focus: 'Trend validation', summary: 'Check if new cuff calibration held after sync.' },
  { id: 'A5', patient: 'Patient 0914', focus: 'Weekly summary', summary: 'Package data for PCP handoff.' },
];

const alertFeed = [
  { id: 1, level: 'critical', patient: 'Patient 1042', message: 'Systolic average crossed 165 mmHg over the last 45 minutes. Escalation protocol recommended.', time: '2 mins ago' },
  { id: 2, level: 'warning', patient: 'Patient 0876', message: 'Missed two scheduled readings and device battery dropped below 15%.', time: '11 mins ago' },
  { id: 3, level: 'info', patient: 'Patient 3120', message: 'Lifestyle journal indicates poor sleep quality linked with evening spikes.', time: '26 mins ago' },
  { id: 4, level: 'success', patient: 'Patient 2231', message: 'Seven-day average improved by 8 mmHg after care-plan revision.', time: '1 hour ago' },
  { id: 5, level: 'critical', patient: 'Patient 4450', message: 'No telemetry received from home hub for 9 hours while risk score remains elevated.', time: '3 hours ago' },
];

const timelineFeed = [
  { icon: ShieldAlert, title: 'Escalation threshold crossed', time: 'Just now', desc: 'Patient 1042 triggered urgent review after three consecutive high readings.', color: 'text-rose-500', delay: 0.05 },
  { icon: Stethoscope, title: 'Medication adjustment recorded', time: '14 mins ago', desc: 'Clinician updated evening ACE inhibitor dosage for Patient 0876.', color: 'text-indigo-500', delay: 0.1 },
  { icon: Waves, title: 'Stress correlation detected', time: '22 mins ago', desc: 'Risk engine linked elevated pulse pressure to reported stress events.', color: 'text-amber-500', delay: 0.15 },
];

const cadenceCards = [
  { label: 'Nurse outreach window', time: 'Today, 4:00 PM', tone: 'text-indigo-500 bg-indigo-500/10' },
  { label: 'Provider case review', time: 'Tomorrow, 9:30 AM', tone: 'text-rose-500 bg-rose-500/10' },
  { label: 'Weekly cohort export', time: 'Friday, 6:00 PM', tone: 'text-emerald-500 bg-emerald-500/10' },
];

const heroHighlights = [
  {
    title: 'Critical Cohort',
    detail: '18 patients require same-day review based on sustained hypertension and telemetry gaps.',
    accent: 'from-rose-500/20 via-orange-500/10 to-transparent',
  },
  {
    title: 'Median Response Time',
    detail: 'Clinician acknowledgement is averaging 11 minutes across the urgent queue.',
    accent: 'from-sky-500/20 via-cyan-500/10 to-transparent',
  },
  {
    title: 'Device Compliance',
    detail: '97.8% of home cuffs synced successfully in the last ingestion cycle.',
    accent: 'from-emerald-500/20 via-green-500/10 to-transparent',
  },
];

export default function NeumorphicDashboard({ initialTab = 'Overview', onHomeClick }) {
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <div
      className={cn(
        'min-h-screen font-satoshi transition-colors duration-500 flex selection:bg-indigo-500/30',
        isDark ? 'dark-neumorphic bg-[#1e2030] text-[#e2e8f0]' : 'bg-[#e0e5ec] text-[#4a5568]'
      )}
    >
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onHomeClick={onHomeClick} />

      <div className="flex-1 flex flex-col min-h-screen">
        <Header isDark={isDark} setIsDark={setIsDark} activeTab={activeTab} />

        <main className="flex-1 p-4 md:p-8 space-y-8 custom-scrollbar relative">
          {activeTab === 'Overview' && <OverviewPanel />}
          {activeTab === 'Clinical Feed' && <NewsCenter />}
          {activeTab === 'Risk Stratification' && <RiskPanel />}
          {activeTab === 'Care Queue' && <CareQueuePanel />}
          {activeTab === 'Alerts' && <AlertsPanel />}
          {activeTab === 'Reports' && <ReportsPanel />}
          {activeTab === 'Calculate BP' && <AnalysisModule />}
        </main>
      </div>
    </div>
  );
}

function OverviewPanel() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-down pb-12">
      <section className="nm-flat rounded-[32px] p-6 md:p-8 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.15),transparent_38%)]"></div>
        <div className="relative z-10 flex flex-col xl:flex-row xl:items-end xl:justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.35em] opacity-60 mb-3 text-[#ff6b2b] font-bold">Clinical Operations</p>
            <h1 className="font-general font-bold text-4xl md:text-5xl tracking-tight leading-tight text-[var(--color-nm-text)]">
              Blood Pressure Analyzer Command Center
            </h1>
            <p className="mt-4 text-base md:text-lg opacity-80 leading-relaxed font-medium">
              Remote hypertension monitoring, cohort prioritization, and intervention timing in a single administrative surface.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full xl:max-w-3xl">
            {heroHighlights.map((item) => (
              <div key={item.title} className="nm-inset rounded-3xl p-5 relative overflow-hidden group hover:nm-flat-hover transition-all">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative z-10">
                  <h3 className="font-general font-bold text-lg mb-2 text-[var(--color-nm-text)]">{item.title}</h3>
                  <p className="text-sm opacity-80 leading-relaxed text-[var(--color-nm-text)] font-medium">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsGrid />

      <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_0.95fr] gap-8">
        <section className="nm-flat rounded-[32px] p-6 md:p-8 overflow-hidden">
          <TrendBoard />
        </section>

        <div className="space-y-8">
          <section className="nm-flat rounded-[32px] p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] opacity-50 mb-2">Live Queue</p>
                <h3 className="font-general font-semibold text-2xl tracking-tight">Recent Activity</h3>
              </div>
              <RippleButton className="px-5 py-2 rounded-xl text-sm font-bold text-indigo-500 hover:text-indigo-400">
                Refresh
              </RippleButton>
            </div>
            <div className="space-y-4">
              {timelineFeed.map((item) => (
                <React.Fragment key={item.title}>
                  <ActivityItem {...item} />
                  <div className="h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent last:hidden"></div>
                </React.Fragment>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-8">
            <section className="nm-flat rounded-[32px] p-6 lg:p-8">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] opacity-50 mb-2 text-[#ff6b2b] font-bold">Operational Cadence</p>
                  <h3 className="font-general font-bold text-2xl tracking-tight text-[var(--color-nm-text)]">Upcoming Actions</h3>
                </div>
              </div>
              <div className="space-y-3">
                {cadenceCards.map((item) => (
                  <div key={item.label} className="nm-inset rounded-xl p-4 flex items-center justify-between gap-4">
                    <span className="font-bold text-sm text-[var(--color-nm-text)]">{item.label}</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${item.tone}`}>{item.time}</span>
                  </div>
                ))}
              </div>
            </section>

            <TerminalWidget />
            <HardwarePulse />
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendBoard() {
  const bars = [72, 84, 66, 92, 74, 81, 69];

  return (
    <div className="space-y-6 h-full">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] opacity-50 mb-2">Cohort Trends</p>
          <h2 className="font-general font-semibold text-3xl tracking-tight">7-Day Pressure Stability</h2>
          <p className="opacity-70 mt-2 max-w-2xl">
            Blended telemetry across the monitored cohort, weighted by urgency, adherence, and recency of abnormal readings.
          </p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="nm-inset rounded-2xl px-4 py-3">
            <span className="opacity-60 mr-2">Most improved</span>
            <span className="font-semibold">Patient 2231</span>
          </div>
          <div className="nm-inset rounded-2xl px-4 py-3">
            <span className="opacity-60 mr-2">Watch point</span>
            <span className="font-semibold">Evening spikes</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.8fr] gap-6">
        <div className="nm-inset rounded-[28px] p-5 md:p-6">
          <div className="flex items-end justify-between gap-3 h-72">
            {bars.map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-3 h-full justify-end">
                <div className="text-xs font-semibold opacity-50">D{index + 1}</div>
                <div className="w-full rounded-[24px] bg-gradient-to-t from-indigo-500 via-sky-400 to-emerald-300 shadow-[0_12px_24px_rgba(59,130,246,0.18)] relative overflow-hidden" style={{ height: `${height}%` }}>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35),transparent_45%)]"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <InsightCard icon={Target} title="Escalation accuracy" value="92%" detail="High-risk labels matched clinician intervention decisions over the last 30 cases." accent="text-indigo-500" />
          <InsightCard icon={HeartPulse} title="Cuff adherence" value="88%" detail="Most drop-off still happens after 8 PM in the low-adherence cohort." accent="text-emerald-500" />
          <InsightCard icon={Users} title="Care coverage" value="146" detail="Patients currently in enhanced monitoring with documented outreach plans." accent="text-amber-500" />
        </div>
      </div>
    </div>
  );
}

function RiskPanel() {
  const totals = useMemo(() => {
    const urgent = cohortRiskRows.filter((row) => row.risk === 'Urgent').length;
    const high = cohortRiskRows.filter((row) => row.risk === 'High').length;
    const avgSystolic = Math.round(cohortRiskRows.reduce((sum, row) => sum + row.systolic, 0) / cohortRiskRows.length);
    return { urgent, high, avgSystolic };
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-down pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <MetricCard icon={ShieldAlert} label="Urgent Patients" value={String(totals.urgent)} accent="text-rose-500" detail="Immediate review recommended based on threshold breaches." />
        <MetricCard icon={TrendingUp} label="High-Risk Cohort" value={String(totals.high)} accent="text-amber-500" detail="Patients trending above sustained control targets." />
        <MetricCard icon={HeartPulse} label="Average Systolic" value={`${totals.avgSystolic} mmHg`} accent="text-emerald-500" detail="Calculated from the visible risk table cohort." />
        <MetricCard icon={Sparkles} label="Model Confidence" value="89%" accent="text-indigo-500" detail="Confidence in next-day escalation prediction quality." />
      </div>

      <section className="nm-flat rounded-[28px] p-6 md:p-8 overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] opacity-50 mb-2">Risk Engine</p>
            <h2 className="font-general font-semibold text-3xl tracking-tight">Patient Stratification</h2>
            <p className="opacity-70 mt-2 max-w-2xl">
              Cohort ordered by urgency, current pressure, adherence, and intervention notes for clinician review.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="nm-inset rounded-2xl px-4 py-3">
              <span className="opacity-60 mr-2">Highest concern</span>
              <span className="font-semibold">Patient 1042</span>
            </div>
            <div className="nm-inset rounded-2xl px-4 py-3">
              <span className="opacity-60 mr-2">Most improved</span>
              <span className="font-semibold">Patient 2231</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-sm">
            <thead>
              <tr className="border-b border-black/8 dark:border-white/8 text-left">
                <th className="py-3 pr-4 font-semibold opacity-60">Patient</th>
                <th className="py-3 pr-4 font-semibold opacity-60">BP</th>
                <th className="py-3 pr-4 font-semibold opacity-60">Pulse</th>
                <th className="py-3 pr-4 font-semibold opacity-60">Risk</th>
                <th className="py-3 pr-4 font-semibold opacity-60">Adherence</th>
                <th className="py-3 pr-4 font-semibold opacity-60">Trend</th>
                <th className="py-3 font-semibold opacity-60">Clinical Note</th>
              </tr>
            </thead>
            <tbody>
              {cohortRiskRows.map((row) => (
                <tr key={row.patient} className="border-b border-black/6 dark:border-white/6 last:border-b-0 align-top">
                  <td className="py-4 pr-4 font-semibold">{row.patient}</td>
                  <td className="py-4 pr-4">{row.systolic}/{row.diastolic} mmHg</td>
                  <td className="py-4 pr-4">{row.pulse} bpm</td>
                  <td className={cn('py-4 pr-4 font-semibold', riskTone(row.risk))}>{row.risk}</td>
                  <td className="py-4 pr-4">{row.adherence}</td>
                  <td className={cn('py-4 pr-4 font-medium', row.trend === 'Falling' ? 'text-emerald-500' : row.trend === 'Rising' ? 'text-rose-500' : 'text-amber-500')}>{row.trend}</td>
                  <td className="py-4 opacity-75">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function CareQueuePanel() {
  const [items, setItems] = useState(careQueue);

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData('index', index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, index) => {
    const dragIndex = Number(e.dataTransfer.getData('index'));
    if (Number.isNaN(dragIndex)) return;

    const updated = [...items];
    const dragged = updated[dragIndex];
    updated.splice(dragIndex, 1);
    updated.splice(index, 0, dragged);
    setItems(updated);
  };

  return (
    <div className="max-w-4xl space-y-8 animate-fade-down pb-10">
      <div>
        <h1 className="font-general font-bold text-3xl tracking-tight text-[#ff7a59] dark:text-[#ff8a6f] mb-8">
          Care Queue Prioritization
        </h1>

        <section className="nm-flat rounded-[28px] p-6 lg:p-8">
          <h2 className="font-general font-bold text-lg mb-6 text-[var(--color-nm-text)]">
            Drag to reprioritize follow-up tasks
          </h2>

          <div className="space-y-3">
            {items.map((item, index) => (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
                className="nm-inset rounded-xl p-4 flex items-start justify-between gap-4 cursor-move hover:bg-black/5 dark:hover:bg-white/5 transition-colors border border-transparent hover:border-black/5 dark:hover:border-white/10"
                style={{ cursor: 'grab' }}
              >
                <div>
                  <div className="font-semibold text-sm text-[var(--color-nm-text)]">{item.patient}</div>
                  <div className="text-xs uppercase tracking-[0.25em] opacity-45 mt-1">{item.focus}</div>
                </div>
                <p className="text-sm max-w-md text-right opacity-75">{item.summary}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[var(--color-nm-text)] opacity-50">
            Queue order controls the clinician handoff order on the next review cycle.
          </p>
        </section>
      </div>
    </div>
  );
}

function AlertsPanel() {
  return (
    <div className="max-w-4xl space-y-8 animate-fade-down pb-10">
      <div>
        <h1 className="font-general font-bold text-3xl tracking-tight text-[#ff7a59] dark:text-[#ff8a6f] mb-8">
          Alert Center
        </h1>

        <section className="nm-flat rounded-[28px] p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-general font-bold text-lg text-[var(--color-nm-text)]">
              Active Notifications
            </h2>
            <button className="text-sm text-[#ff6b2b] hover:underline font-medium transition-all">Mark all as reviewed</button>
          </div>

          <div className="space-y-4">
            {alertFeed.map((alert) => (
              <div
                key={alert.id}
                className="nm-inset rounded-xl p-5 flex items-start gap-4 transition-colors hover:bg-black/5 dark:hover:bg-white/5 border border-transparent hover:border-black/5 dark:hover:border-white/10"
              >
                <div className={cn('w-2 h-2 mt-2 rounded-full shrink-0', alertDot(alert.level))} />
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1 gap-4">
                    <span className="font-bold text-sm text-[var(--color-nm-text)]">{alert.patient}</span>
                    <span className="text-[11px] font-medium opacity-50 text-[var(--color-nm-text)]">{alert.time}</span>
                  </div>
                  <p className="text-sm text-[var(--color-nm-text)] opacity-80 leading-relaxed">
                    {alert.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ReportsPanel() {
  return (
    <div className="max-w-5xl space-y-8 animate-fade-down pb-10">
      <section className="nm-flat rounded-[28px] p-6 md:p-8">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] opacity-50 mb-2">Reporting</p>
            <h2 className="font-general font-semibold text-3xl tracking-tight">Administrative Exports</h2>
            <p className="opacity-70 mt-2 max-w-2xl">
              Ready-to-share reporting bundles for clinicians, program managers, and operations leads.
            </p>
          </div>
          <RippleButton className="px-5 py-3 rounded-2xl text-sm font-bold text-indigo-500">Generate weekly packet</RippleButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <ReportCard title="Provider summary" subtitle="Patient-level trends, outliers, and interventions" />
          <ReportCard title="Operations digest" subtitle="Telemetry health, staffing load, and response times" />
          <ReportCard title="Program outcomes" subtitle="Cohort control rates and adherence deltas" />
        </div>
      </section>
    </div>
  );
}

function Sidebar({ activeTab, setActiveTab, onHomeClick }) {
  const menuGroups = [
    {
      title: 'MAIN MENU',
      items: [{ label: 'Overview' }, { label: 'Risk Stratification' }, { label: 'Clinical Feed' }, { label: 'Care Queue' }, { label: 'Calculate BP' }],
    },
    {
      title: 'OPERATIONS',
      items: [{ label: 'Alerts' }, { label: 'Reports' }],
    },
  ];

  return (
    <aside className="w-[288px] h-screen sticky top-0 hidden lg:flex flex-col border-r border-black/5 dark:border-white/5 py-8 px-6 transition-all z-20 overflow-y-auto custom-scrollbar">
      <button onClick={onHomeClick} className="w-full text-left nm-flat rounded-2xl flex items-center space-x-3 mb-10 p-4 hover:nm-flat-hover transition-all cursor-pointer">
        <div className="w-10 h-10 nm-inset rounded-xl flex items-center justify-center text-indigo-500 bg-transparent">
          <HeartPulse className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-general font-bold text-[15px] tracking-tight leading-none text-[var(--color-nm-text)]">BP Analyzer</h1>
          <span className="text-[11px] opacity-60 text-[var(--color-nm-text)]">Back to Home</span>
        </div>
      </button>

      <nav className="flex-1 space-y-8">
        {menuGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-3 px-2 text-[var(--color-nm-text)]">{group.title}</h3>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = activeTab === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => setActiveTab(item.label)}
                    className={cn(
                      'w-full flex items-center px-4 py-2.5 rounded-xl font-medium text-[13px] transition-all duration-300 group relative overflow-hidden',
                      isActive ? 'nm-inset text-indigo-500' : 'text-[var(--color-nm-text)] bg-transparent opacity-60 hover:opacity-100 hover:translate-x-1'
                    )}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/0 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-8 pt-6 flex flex-col gap-4">
        <div className="nm-flat rounded-2xl p-4 flex items-center space-x-4">
          <div className="w-10 h-10 nm-inset rounded-full flex items-center justify-center font-bold text-[10px] bg-[var(--color-nm-bg)] text-[var(--color-nm-text)]">
            CA
          </div>
          <div className="flex flex-col text-left">
            <h4 className="font-bold text-sm text-[var(--color-nm-text)]">Clinical Admin</h4>
            <span className="text-[11px] opacity-60 text-[var(--color-nm-text)]">Remote Monitoring Ops</span>
          </div>
        </div>
        <button className="w-full font-bold text-[11px] uppercase tracking-wider text-[#ff6b2b] py-3 rounded-xl hover:bg-[#ff6b2b]/10 transition-colors border border-[#ff6b2b]/20">
          EXPORT READY
        </button>
      </div>
    </aside>
  );
}

function Header({ isDark, setIsDark, activeTab }) {
  return (
    <header className="sticky top-4 h-[72px] mx-8 mt-4 nm-flat rounded-3xl flex items-center justify-between px-6 z-50 shrink-0">
      <div className="flex items-center space-x-2 text-[13px] font-medium opacity-80">
        <span className="text-[var(--color-nm-text)] opacity-60">Dashboard</span>
        <ChevronRight className="w-3 h-3 text-[var(--color-nm-text)] opacity-40" />
        <span className="text-indigo-500">{activeTab}</span>
      </div>

      <div className="flex items-center space-x-6">
        <div className="hidden md:flex nm-inset rounded-full px-4 py-2 w-[288px] items-center space-x-3">
          <Search className="w-4 h-4 opacity-50" />
          <input type="text" placeholder="Search patients, cohorts, alerts..." className="bg-transparent border-none outline-none text-sm w-full placeholder:text-[var(--color-nm-text)]/50" />
        </div>

        <button onClick={() => setIsDark(!isDark)} className="w-10 h-10 nm-button rounded-full flex items-center justify-center text-[var(--color-nm-text)]">
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button className="w-10 h-10 nm-button rounded-full flex items-center justify-center text-[var(--color-nm-text)] relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full animate-glow-pulse"></span>
        </button>

        <div className="w-10 h-10 rounded-full nm-inset p-1 cursor-pointer flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-[linear-gradient(135deg,#7c3aed,#14b8a6)] text-white text-xs font-bold flex items-center justify-center">BP</div>
        </div>
      </div>
    </header>
  );
}

function ActivityItem({ icon: Icon, title, desc, time, color, delay }) {
  return (
    <div className="flex items-start space-x-4 opacity-0 animate-slide-bounce" style={{ animationDelay: `${delay}s`, animationFillMode: 'forwards' }}>
      <div className="w-10 h-10 nm-inset rounded-full flex items-center justify-center shrink-0 mt-1" style={{ color: 'var(--color-nm-text)' }}>
        <Icon className={cn('w-4 h-4', color)} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline mb-1 gap-4">
          <h4 className="font-semibold text-sm truncate text-[var(--color-nm-text)]">{title}</h4>
          <span className="text-xs opacity-50 shrink-0 text-[var(--color-nm-text)]">{time}</span>
        </div>
        <p className="text-sm opacity-70 text-[var(--color-nm-text)]">{desc}</p>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, detail, accent }) {
  return (
    <div className="nm-flat-hover rounded-3xl p-6 min-h-[180px] flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className={cn('w-12 h-12 nm-inset rounded-2xl flex items-center justify-center', accent)}>
          <Icon className="w-5 h-5" />
        </div>
        <Target className="w-4 h-4 opacity-35" />
      </div>
      <div>
        <p className="text-sm opacity-60 mb-2">{label}</p>
        <p className="font-general font-semibold text-3xl tracking-tight mb-2">{value}</p>
        <p className="text-sm opacity-70 leading-relaxed">{detail}</p>
      </div>
    </div>
  );
}

function InsightCard({ icon: Icon, title, value, detail, accent }) {
  return (
    <div className="nm-flat-hover rounded-[28px] p-5 md:p-6">
      <div className="flex items-center justify-between mb-5">
        <div className={cn('w-11 h-11 nm-inset rounded-2xl flex items-center justify-center', accent)}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="text-xs uppercase tracking-[0.25em] opacity-45">Live</div>
      </div>
      <div className="font-general text-3xl font-bold tracking-tight mb-2">{value}</div>
      <div className="font-semibold mb-2">{title}</div>
      <p className="text-sm opacity-70 leading-relaxed">{detail}</p>
    </div>
  );
}

function ReportCard({ title, subtitle }) {
  return (
    <div className="nm-inset rounded-[24px] p-5 flex flex-col gap-4 min-h-[180px]">
      <div className="w-12 h-12 rounded-2xl nm-flat flex items-center justify-center text-indigo-500">
        <ClipboardList className="w-5 h-5" />
      </div>
      <div>
        <h3 className="font-general font-semibold text-xl tracking-tight">{title}</h3>
        <p className="text-sm opacity-70 mt-2 leading-relaxed">{subtitle}</p>
      </div>
      <button className="text-sm font-semibold text-indigo-500 text-left">Open template</button>
    </div>
  );
}

function riskTone(risk) {
  if (risk === 'Urgent') return 'text-rose-500';
  if (risk === 'High') return 'text-amber-500';
  if (risk === 'Moderate') return 'text-indigo-500';
  return 'text-emerald-500';
}

function alertDot(level) {
  if (level === 'critical') return 'bg-rose-500 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.6)]';
  if (level === 'warning') return 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]';
  if (level === 'success') return 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]';
  return 'bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.6)]';
}
