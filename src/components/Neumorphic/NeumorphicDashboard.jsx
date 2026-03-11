import React, { useMemo, useState, useEffect } from 'react';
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
import { supabase } from '../../supabaseClient';

const tabs = ['Overview', 'Analytics', 'Patients', 'News', 'Settings'];
const cohortRiskRows = [
  { patient: 'Patient 1042', systolic: 168, diastolic: 106, pulse: 92, risk: 'Urgent', adherence: 'Low', trend: 'Rising', note: 'Three elevated evening readings and missed medication logs.' },
  { patient: 'Patient 0876', systolic: 156, diastolic: 98, pulse: 88, risk: 'High', adherence: 'Medium', trend: 'Volatile', note: 'High morning variability after dosage adjustment.' },
  { patient: 'Morning readings', systolic: 149, diastolic: 94, pulse: 80, risk: 'High', adherence: 'High', trend: 'Stable', note: 'Improving after seven-day remote coaching plan.' },
  { patient: 'Patient 3120', systolic: 142, diastolic: 90, pulse: 77, risk: 'Moderate', adherence: 'Low', trend: 'Rising', note: 'Late-night spikes align with poor sleep reports.' },
  { patient: 'Patient 0914', systolic: 136, diastolic: 86, pulse: 72, risk: 'Moderate', adherence: 'High', trend: 'Falling', note: 'Home readings normalizing after sodium intake intervention.' },
  { patient: 'Patient 4478', systolic: 128, diastolic: 82, pulse: 70, risk: 'Low', adherence: 'High', trend: 'Stable', note: 'At-home and clinic readings are now aligned.' },
];

const careQueue = [
  { id: 'A1', patient: 'Patient 1042', focus: 'Urgent review', summary: 'Escalate to clinician in the next 30 minutes.' },
  { id: 'A2', patient: 'Patient 0876', focus: 'Medication follow-up', summary: 'Confirm dosage tolerance and morning intake.' },
  { id: 'A3', patient: 'Patient 3120', focus: 'Behavioral coaching', summary: 'Review sleep hygiene and evening caffeine intake.' },
  { id: 'A4', patient: 'Morning readings', focus: 'Trend validation', summary: 'Check if new cuff calibration held after sync.' },
  { id: 'A5', patient: 'Patient 0914', focus: 'Weekly summary', summary: 'Package data for PCP handoff.' },
];

const alertFeed = [
  { id: 1, level: 'critical', patient: 'Patient 1042', message: 'Systolic average crossed 165 mmHg over the last 45 minutes. Escalation protocol recommended.', time: '2 mins ago' },
  { id: 2, level: 'warning', patient: 'Patient 0876', message: 'Missed two scheduled readings and device battery dropped below 15%.', time: '11 mins ago' },
  { id: 3, level: 'info', patient: 'Patient 3120', message: 'Lifestyle journal indicates poor sleep quality linked with Post-meal spikes.', time: '26 mins ago' },
  { id: 4, level: 'success', patient: 'Morning readings', message: 'Seven-day average improved by 8 mmHg after care-plan revision.', time: '1 hour ago' },
  { id: 5, level: 'critical', patient: 'Patient 4450', message: 'No telemetry received from home hub for 9 hours while risk score remains elevated.', time: '3 hours ago' },
];

const timelineFeed = [
  { icon: ShieldAlert, title: 'Stage 2 spike detected', time: 'Just now', desc: 'Patient 1042 logged two consecutive readings above 160 mmHg.', color: 'text-rose-500', delay: 0.05 },
  { icon: Stethoscope, title: 'BP plan updated', time: '14 mins ago', desc: 'Clinician adjusted evening routine and sodium target for Patient 0876.', color: 'text-indigo-500', delay: 0.1 },
  { icon: Waves, title: 'Low-BP advisory sent', time: '22 mins ago', desc: 'Care team shared hydration and slow-stand guidance for low diastolic alerts.', color: 'text-amber-500', delay: 0.15 },
];const cadenceCards = [
  { label: 'Morning BP scan', time: 'Today, 7:30 AM', tone: 'text-indigo-500 bg-indigo-500/10' },
  { label: 'Medication review', time: 'Today, 6:00 PM', tone: 'text-rose-500 bg-rose-500/10' },
  { label: 'Cuff calibration window', time: 'Friday, 3:00 PM', tone: 'text-emerald-500 bg-emerald-500/10' },
];const heroHighlights = [
  {
    title: 'Uncontrolled Readings',
    detail: '14 patients above 140/90 mmHg in the last 24 hours and flagged for review.',
    accent: 'from-rose-500/20 via-orange-500/10 to-transparent',
  },
  {
    title: 'Median BP Drop',
    detail: 'Cohort median decreased 6 mmHg after adherence nudges and diet coaching.',
    accent: 'from-sky-500/20 via-cyan-500/10 to-transparent',
  },
  {
    title: 'Measurement Adherence',
    detail: '89% of patients completed both morning and evening readings this week.',
    accent: 'from-emerald-500/20 via-green-500/10 to-transparent',
  },
];export default function NeumorphicDashboard({ initialTab = 'Overview', onHomeClick }) {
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
          <p className="text-xs uppercase tracking-[0.28em] opacity-50 mb-2">BP Trends</p>
          <h2 className="font-general font-semibold text-3xl tracking-tight">7-Day BP Stability</h2>
          <p className="opacity-70 mt-2 max-w-2xl">
            Rolling BP averages across the cohort, weighted by risk tier, adherence, and recency of abnormal readings.
          </p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="nm-inset rounded-2xl px-4 py-3">
            <span className="opacity-60 mr-2">Most improved BP</span>
            <span className="font-semibold">Morning readings</span>
          </div>
          <div className="nm-inset rounded-2xl px-4 py-3">
            <span className="opacity-60 mr-2">Watch point</span>
            <span className="font-semibold">Post-meal spikes</span>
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
  const [cohortRows, setCohortRows] = useState([]);
  const [totals, setTotals] = useState({ urgent: 0, high: 0, avgSystolic: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStratificationData = async () => {
      setIsLoading(true);
      try {
        const [datasetRes, outputRes] = await Promise.all([
          supabase.from('dataset').select('*').order('id', { ascending: false }).limit(20),
          supabase.from('output').select('*').order('id', { ascending: false }).limit(20)
        ]);

        if (datasetRes.error) throw datasetRes.error;
        if (outputRes.error) throw outputRes.error;

        if (datasetRes.data && outputRes.data) {
          let urgentCount = 0;
          let highCount = 0;
          let sysTotal = 0;

          const rows = datasetRes.data.map((record, index) => {
            const sys = record['Systolic (mmHg)'];
            const dia = record['Diastolic (mmHg)'];
            sysTotal += sys;

            // Simple mock of pulse using sys/dia gap (+ baseline)
            const pulsePrediction = Math.round(70 + (sys - dia) * 0.3 + (Math.random() * 10 - 5));

            // Find matching output if possible (aligned by index for recent matches)
            const matchedOutput = outputRes.data[index];
            let rawRisk = matchedOutput ? matchedOutput['Risk Trajectory'] : 'MODERATE';
            let formattedRisk = 'Moderate';

            if (rawRisk === 'CRITICAL') {
              formattedRisk = 'Urgent';
              urgentCount++;
            } else if (rawRisk === 'HIGH') {
              formattedRisk = 'High';
              highCount++;
            } else if (rawRisk === 'MODERATE' || rawRisk === 'GUARDED') {
              formattedRisk = 'Moderate';
            } else {
              formattedRisk = 'Low';
            }

            // Pseudo-calculations for adherence and trend (randomized for demo feel, but tied to risk)
            const adherence = formattedRisk === 'Urgent' ? 'Low' : formattedRisk === 'High' ? 'Medium' : 'High';
            let trend = 'Stable';
            if (sys > 140) trend = 'Rising';
            else if (sys < 110) trend = 'Falling';
            else if (sys > 130 && sys <= 140) trend = 'Volatile';

            // Base note off of the activity level/smoking/BMI profile
            let note = "Routine measurement logged.";
            if (record.Smoking === 'Yes') note = "Smoking factor elevates cardiovascular risk.";
            else if (record['Activity Level'] && record['Activity Level'].includes('Sedentary')) note = "Sedentary lifestyle logged; consider prescribing physical activity.";
            else if (record.BMI > 30) note = "Obesity factor present; weight management recommended.";
            else if (record['Family Hist'] === 'Present') note = "Family history noted; maintaining strict vigilance.";

            return {
              id: record.id,
              patient: record.name || `Patient ${record.id}`,
              systolic: sys,
              diastolic: dia,
              pulse: pulsePrediction,
              risk: formattedRisk,
              adherence: adherence,
              trend: trend,
              note: note
            };
          });

          setCohortRows(rows);

          // Calculate average confidence score from matching output rows
          const validConfidences = outputRes.data.map(out => out['Confidence Score']).filter(c => typeof c === 'number');
          const avgConfidence = validConfidences.length > 0
            ? Math.round(validConfidences.reduce((a, b) => a + b, 0) / validConfidences.length)
            : 89; // Fallback to 89 if no valid scores found

          setTotals({
            urgent: urgentCount,
            high: highCount,
            avgSystolic: rows.length > 0 ? Math.round(sysTotal / rows.length) : 0,
            avgConfidence: avgConfidence
          });
        }
      } catch (err) {
        console.error("Error fetching patient stratification data", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStratificationData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-down pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <MetricCard icon={ShieldAlert} label="Urgent Patients" value={String(totals.urgent || 0)} accent="text-rose-500" detail="Immediate review recommended based on threshold breaches." />
        <MetricCard icon={TrendingUp} label="High-Risk Cohort" value={String(totals.high || 0)} accent="text-amber-500" detail="Patients trending above sustained control targets." />
        <MetricCard icon={HeartPulse} label="Average Systolic" value={`${totals.avgSystolic || 0} mmHg`} accent="text-emerald-500" detail="Calculated from the visible risk table cohort." />
        <MetricCard icon={Sparkles} label="Model Confidence" value={`${totals.avgConfidence || 89}%`} accent="text-indigo-500" detail="Confidence in next-day escalation prediction quality." />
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
              <span className="font-semibold">{cohortRows.length > 0 ? cohortRows[0].patient : 'None'}</span>
            </div>
            <div className="nm-inset rounded-2xl px-4 py-3">
              <span className="text-xs uppercase tracking-widest text-[#ff6b2b] font-bold">Live Synced DB</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
            </div>
          ) : cohortRows.length > 0 ? (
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
                {cohortRows.map((row) => (
                  <tr key={row.id} className="border-b border-black/6 dark:border-white/6 last:border-b-0 align-top">
                    <td className="py-4 pr-4 font-semibold text-[var(--color-nm-text)]">{row.patient}</td>
                    <td className="py-4 pr-4">{row.systolic}/{row.diastolic} mmHg</td>
                    <td className="py-4 pr-4">{row.pulse} bpm</td>
                    <td className={cn('py-4 pr-4 font-bold uppercase tracking-wider text-xs', riskTone(row.risk))}>{row.risk}</td>
                    <td className="py-4 pr-4">{row.adherence}</td>
                    <td className={cn('py-4 pr-4 font-semibold uppercase tracking-wider text-[11px]', row.trend === 'Falling' ? 'text-emerald-500' : row.trend === 'Rising' ? 'text-rose-500' : 'text-amber-500')}>{row.trend}</td>
                    <td className="py-4 opacity-75 font-medium">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12 opacity-50">
              <p className="font-semibold">No recent patient risk data found in the database.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function CareQueuePanel() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchcareQueueData = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('dataset')
          .select('*')
          .order('id', { ascending: false })
          .limit(10);

        if (error) throw error;

        if (data) {
          const generatedQueue = data.map((record, index) => {
            const sys = record['Systolic (mmHg)'];
            const dia = record['Diastolic (mmHg)'];
            const age = record.Age;
            const gender = record.Gender;
            const patientName = record.name || `Patient ${record.id}`;

            let bpCategory = 'Medium';
            let focus = 'Routine Review';
            let carePlan = '';

            // 1) BP Categorization
            if (sys >= 140 || dia >= 90) {
              bpCategory = 'High';
              focus = 'Hypertension Check';
            } else if (sys <= 90 || dia <= 60) {
              bpCategory = 'Low';
              focus = 'Hypotension Alert';
            }

            // 2) Age-wise logic
            let ageFactor = 'Adult';
            if (age >= 65) ageFactor = 'Senior';
            else if (age <= 30) ageFactor = 'Young Adult';

            // 3) Combined Care Generation
            if (bpCategory === 'High') {
              if (ageFactor === 'Senior') {
                carePlan = `Monitor for isolated systolic hypertension common in seniors. Ensure gradual BP reduction to avoid orthostatic hypotension. Check renal function.`;
              } else {
                carePlan = `High BP detected. Focus on aggressive lifestyle changes (DASH diet, exercise). Evaluate for secondary causes of hypertension.`;
              }
              if (gender === 'Female') carePlan += ` Review oral contraceptives or hormone therapies as potential contributors.`;
            } else if (bpCategory === 'Low') {
              if (ageFactor === 'Senior') {
                carePlan = `High fall risk! Review current medications for over-treatment. Ensure adequate hydration and slow positional changes.`;
              } else {
                carePlan = `Low BP detected. Advise on increased fluid and salt intake, and wearing compression stockings if symptomatic.`;
              }
              if (gender === 'Female' && age <= 45) carePlan += ` Check for anemia or pregnancy-related hypotension.`;
            } else {
              carePlan = `BP is well-controlled. Continue current routine.`;
              if (ageFactor === 'Senior') carePlan += ` Maintain annual cardiovascular screenings.`;
              if (gender === 'Male' && age >= 45) carePlan += ` Periodic lipid and glucose monitoring advised.`;
            }

            return {
              id: `q-${record.id}-${index}`,
              patient: `${patientName} (${age}y, ${gender})`,
              focus: focus,
              summary: carePlan,
            };
          });

          setItems(generatedQueue);
        }
      } catch (err) {
        console.error("Error fetching care queue:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchcareQueueData();
  }, []);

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
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-general font-bold text-lg text-[var(--color-nm-text)]">
              Drag to reprioritize follow-up tasks
            </h2>
            <span className="text-xs uppercase tracking-widest text-indigo-500 font-bold bg-indigo-500/10 px-3 py-1.5 rounded-xl">
              Age & Gender Insights Active
            </span>
          </div>

          <div className="space-y-3">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="w-6 h-6 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
              </div>
            ) : items.length > 0 ? (
              items.map((item, index) => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                  className="nm-inset rounded-xl p-4 flex items-start justify-between gap-4 cursor-move hover:bg-black/5 dark:hover:bg-white/5 transition-colors border border-transparent hover:border-black/5 dark:hover:border-white/10"
                  style={{ cursor: 'grab' }}
                >
                  <div className="min-w-[140px]">
                    <div className="font-semibold text-sm text-[var(--color-nm-text)]">{item.patient}</div>
                    <div className="text-xs uppercase tracking-[0.25em] opacity-45 mt-1 text-[#ff6b2b]">{item.focus}</div>
                  </div>
                  <p className="text-sm flex-1 text-right opacity-80 font-medium leading-relaxed">{item.summary}</p>
                </div>
              ))
            ) : (
              <p className="text-center opacity-50 text-sm py-4">No patients available in queue.</p>
            )}
          </div>

          <p className="mt-6 text-xs text-[var(--color-nm-text)] opacity-50">
            Queue order controls the clinician handoff order on the next review cycle. Predictions are adjusted by demography.
          </p>
        </section>
      </div>
    </div>
  );
}

function AlertsPanel() {
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAlerts = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('dataset')
        .select('*')
        .order('id', { ascending: false })
        .limit(20);

      if (error) throw error;

      if (data) {
        const generatedAlerts = data.map(record => {
          const sys = record['Systolic (mmHg)'];
          const dia = record['Diastolic (mmHg)'];
          const patientName = record.name || 'Anonymous Patient';

          let level = 'info';
          let message = 'Vitals logged successfully.';

          if (sys >= 180 || dia >= 120) {
            level = 'critical';
            message = `Hypertensive Crisis detected (${sys}/${dia} mmHg). Prediction: High risk of stroke or heart attack. Immediate emergency medical care required!`;
          } else if (sys >= 140 || dia >= 90) {
            level = 'warning';
            message = `High Blood Pressure detected (${sys}/${dia} mmHg). Prediction: Increased cardiovascular risk. Medical consultation and lifestyle changes recommended.`;
          } else if (sys <= 90 || dia <= 60) {
            level = 'warning';
            message = `Low Blood Pressure detected (${sys}/${dia} mmHg). Prediction: Risk of dizziness, fainting, or inadequate blood flow to organs. Please monitor symptoms and hydrate.`;
          } else if (sys >= 120 && sys <= 139) {
            level = 'info';
            message = `Elevated Blood Pressure (${sys}/${dia} mmHg). Prediction: Moderate risk trajectory. Preventative lifestyle adjustments advised.`;
          } else {
            level = 'success';
            message = `Normal Blood Pressure (${sys}/${dia} mmHg). Prediction: Stable cardiovascular trajectory. Keep up the healthy habits!`;
          }

          return {
            id: record.id,
            level: level,
            patient: patientName,
            message: message,
            time: 'Recent'
          };
        });

        setAlerts(generatedAlerts);
      }
    } catch (error) {
      console.error('Error fetching alerts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  return (
    <div className="max-w-4xl space-y-8 animate-fade-down pb-10">
      <div>
        <h1 className="font-general font-bold text-3xl tracking-tight text-[#ff7a59] dark:text-[#ff8a6f] mb-8">
          Alert Center
        </h1>

        <section className="nm-flat rounded-[28px] p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-general font-bold text-lg text-[var(--color-nm-text)]">
              Dynamic Vital Predictions
            </h2>
            <button onClick={fetchAlerts} className="text-sm text-[#ff6b2b] hover:underline font-medium transition-all">
              {isLoading ? 'Scanning...' : 'Refresh Alerts'}
            </button>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="w-6 h-6 rounded-full border-2 border-[#ff6b2b]/20 border-t-[#ff6b2b] animate-spin"></div>
              </div>
            ) : alerts.length > 0 ? (
              alerts.map((alert) => (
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
                    <p className="text-sm text-[var(--color-nm-text)] opacity-80 leading-relaxed font-semibold">
                      {alert.message}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center opacity-50 text-sm py-4">No patients have recent BP readings.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function ReportsPanel() {
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('output')
        .select('*')
        .order('id', { ascending: false })
        .limit(50);

      if (error) throw error;
      setReports(data || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const getRiskColor = (category) => {
    if (category?.includes('CRISIS')) return 'text-rose-500';
    if (category?.includes('STAGE 2')) return 'text-orange-500';
    if (category?.includes('STAGE 1')) return 'text-amber-500';
    if (category?.includes('ELEVATED')) return 'text-blue-500';
    return 'text-emerald-500'; // NORMAL
  };

  return (
    <div className="max-w-5xl space-y-8 animate-fade-down pb-10">
      <section className="nm-flat rounded-[28px] p-6 md:p-8">
        <div className="flex items-center justify-between gap-6 flex-wrap border-b border-black/5 dark:border-white/5 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] opacity-50 mb-2">Reporting DB</p>
            <h2 className="font-general font-semibold text-3xl tracking-tight">BP Analysis Reports</h2>
            <p className="opacity-70 mt-2 max-w-2xl">
              Live feed of patient evaluations and risk stratifications executed by the BP Calculator.
            </p>
          </div>
          <button
            onClick={fetchReports}
            disabled={isLoading}
            className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[#e0e5ec] text-[#a78bfa] transition-colors disabled:opacity-50 nm-flat-hover shadow-[4px_4px_8px_#bec3c9,-4px_-4px_8px_#ffffff]"
          >
            {isLoading ? "Fetching..." : "Refresh Records"}
          </button>
        </div>

        <div className="mt-8 overflow-x-auto">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
            </div>
          ) : reports.length > 0 ? (
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="border-b border-black/8 dark:border-white/8 text-left">
                  <th className="py-3 pr-4 font-semibold opacity-60">ID</th>
                  <th className="py-3 pr-4 font-semibold opacity-60">Patient Name</th>
                  <th className="py-3 pr-4 font-semibold opacity-60">Diagnosis</th>
                  <th className="py-3 pr-4 font-semibold opacity-60">Risk Trajectory</th>
                  <th className="py-3 pr-4 font-semibold opacity-60">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-b border-black/6 dark:border-white/6 last:border-b-0 align-middle">
                    <td className="py-4 pr-4 opacity-50 text-xs">#{report.id}</td>
                    <td className="py-4 pr-4 font-semibold text-[var(--color-nm-text)]">{report.name || 'Anonymous'}</td>
                    <td className={cn('py-4 pr-4 font-extrabold tracking-wide text-xs uppercase', getRiskColor(report['Diagnosis Category']))}>
                      {report['Diagnosis Category']}
                    </td>
                    <td className="py-4 pr-4 font-semibold opacity-80 uppercase text-xs tracking-wider">{report['Risk Trajectory']}</td>
                    <td className="py-4 pr-4 font-bold opacity-75">{report['Confidence Score']}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12 opacity-50">
              <ClipboardList className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="font-semibold">No BP analysis reports found in the database.</p>
              <p className="text-xs mt-2">Run a new prediction in the Calculate BP tab to see it here.</p>
            </div>
          )}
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

  const [recentPatient, setRecentPatient] = useState({ name: 'Clinical Admin', initials: 'CA' });

  useEffect(() => {
    const fetchRecentPatient = async () => {
      try {
        const { data, error } = await supabase
          .from('dataset')
          .select('name')
          .order('id', { ascending: false })
          .limit(1);

        if (error) throw error;

        if (data && data.length > 0 && data[0].name) {
          const fullName = data[0].name;
          const initials = fullName
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);

          setRecentPatient({ name: fullName, initials: initials || 'PT' });
        }
      } catch (err) {
        console.error("Error fetching recent patient for sidebar:", err);
      }
    };

    fetchRecentPatient();
  }, [activeTab]); // Refetch when tabs change to keep it fresh

  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const { data, error } = await supabase
        .from('output')
        .select('*')
        .order('id', { ascending: false });

      if (error) throw error;

      if (!data || data.length === 0) {
        alert("No data available to export.");
        return;
      }

      // Prepare CSV Columns
      const headers = ['ID', 'Patient Name', 'Diagnosis Category', 'Risk Trajectory', 'Confidence Score %', 'Date/Time'];
      const csvRows = [headers.join(',')];

      // Format Rows
      data.forEach(row => {
        const values = [
          row.id,
          `"${row.name || 'Anonymous'}"`,
          `"${row['Diagnosis Category']}"`,
          `"${row['Risk Trajectory']}"`,
          row['Confidence Score'],
          `"${new Date(row.created_at).toLocaleString()}"`
        ];
        csvRows.push(values.join(','));
      });

      const csvString = csvRows.join('\n');
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `bp-analysis-report-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (err) {
      console.error("Error exporting data:", err);
      alert("Failed to export data. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <aside className="w-[288px] h-screen sticky top-0 hidden lg:flex flex-col border-r border-black/5 dark:border-white/5 py-8 px-6 transition-all z-20 overflow-y-auto custom-scrollbar print:hidden">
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
          <div className="w-10 h-10 nm-inset rounded-full flex items-center justify-center font-bold text-[10px] bg-[var(--color-nm-bg)] text-[var(--color-nm-text)] shrink-0">
            {recentPatient.initials}
          </div>
          <div className="flex flex-col text-left overflow-hidden">
            <h4 className="font-bold text-sm text-[var(--color-nm-text)] truncate w-full">{recentPatient.name}</h4>
            <span className="text-[11px] opacity-60 text-[var(--color-nm-text)] truncate w-full">Recent Patient</span>
          </div>
        </div>
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="w-full font-bold text-[11px] uppercase tracking-wider text-[#ff6b2b] py-3 rounded-xl hover:bg-[#ff6b2b]/10 transition-colors border border-[#ff6b2b]/30 disabled:opacity-50"
        >
          {isExporting ? 'EXPORTING...' : 'EXPORT READY'}
        </button>
      </div>
    </aside>
  );
}

function Header({ isDark, setIsDark, activeTab }) {
  return (
    <header className="sticky top-4 h-[72px] mx-8 mt-4 nm-flat rounded-3xl flex items-center justify-between px-6 z-50 shrink-0 print:hidden">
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

