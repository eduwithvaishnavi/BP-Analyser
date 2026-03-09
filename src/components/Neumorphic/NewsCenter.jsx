import React from 'react';
import { cn } from '../../utils';
import { ChevronRight, ExternalLink } from 'lucide-react';

const feedItems = [
  {
    source: 'Clinical Ops Memo',
    date: 'March 9, 2026 � 09:10',
    title: 'Morning cohort review flags elevated systolic variance in home-monitoring group B',
    desc: 'Variance widened after the weekend for patients with low adherence scores, suggesting a staffing push toward outbound reminder campaigns.',
    sentiment: 'Priority',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    color: 'text-rose-500',
    bg: 'bg-rose-500'
  },
  {
    source: 'Device Telemetry',
    date: 'March 9, 2026 � 08:42',
    title: 'Cuff sync reliability returns to baseline after overnight gateway patch',
    desc: 'Home devices in the west region recovered from packet-loss spikes and are now back above the 97% sync-success target.',
    sentiment: 'Stable',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=800',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500'
  },
  {
    source: 'Provider Notes',
    date: 'March 9, 2026 � 08:05',
    title: 'Medication titration produced measurable improvement in high-risk subgroup',
    desc: 'Patients enrolled in the revised dosing workflow are showing lower morning pressure peaks over the last seven days.',
    sentiment: 'Improving',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
    color: 'text-indigo-500',
    bg: 'bg-indigo-500'
  },
  {
    source: 'Program Management',
    date: 'March 9, 2026 � 07:30',
    title: 'Care team response times hold under the 15-minute SLA for urgent alerts',
    desc: 'Escalation routing and weekend handoff changes appear to be reducing acknowledgement lag across clinical administrators.',
    sentiment: 'On target',
    image: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&q=80&w=800',
    color: 'text-amber-500',
    bg: 'bg-amber-500'
  },
  {
    source: 'Quality Review',
    date: 'March 8, 2026 � 18:55',
    title: 'Home and clinic reading mismatch persists in a small calibration subset',
    desc: 'The quality team identified a limited set of cuffs that still show persistent deltas versus in-clinic readings and need recalibration.',
    sentiment: 'Watch',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    color: 'text-sky-500',
    bg: 'bg-sky-500'
  }
];

export function NewsCenter() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-down">
      <div className="flex items-center space-x-2 text-sm font-medium opacity-60 mb-6 px-2">
        <span>Dashboard</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-[var(--color-nm-text)] opacity-100 font-bold">Clinical Feed</span>
      </div>

      <div className="flex items-center justify-between px-2 mb-8">
        <h2 className="text-2xl font-general font-semibold tracking-tight">Operations Timeline</h2>
      </div>

      <div className="space-y-6">
        {feedItems.map((item, idx) => (
          <div key={idx} className="nm-flat rounded-3xl p-6 transition-all duration-300 hover:nm-inset flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-48 h-32 md:h-auto shrink-0 rounded-2xl overflow-hidden nm-inset relative pointer-events-none">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover filter brightness-75 transition-transform duration-500 hover:scale-105 hover:brightness-100 pointer-events-auto" />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10 rounded-2xl" />
            </div>

            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <div className="flex justify-between items-start mb-2 gap-4">
                  <span className="text-xs tracking-widest uppercase opacity-50 font-semibold">{item.source}</span>
                  <span className="text-xs opacity-50 font-mono">{item.date}</span>
                </div>

                <h3 className="text-lg font-bold font-general tracking-tight mb-2 opacity-90">{item.title}</h3>
                <p className="text-sm opacity-70 leading-relaxed mb-4">{item.desc}</p>
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--color-nm-sh)]/20 gap-4">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-medium opacity-60">Status:</span>
                  <span className={cn('text-sm font-mono font-bold', item.color)}>{item.sentiment}</span>
                  <div className="flex items-center h-full ml-4">
                    <span className="relative flex h-2 w-2 mr-2">
                      <span className={cn('animate-ping absolute inline-flex h-full w-full rounded-full opacity-75', item.bg)}></span>
                      <span className={cn('relative inline-flex rounded-full h-2 w-2', item.bg)}></span>
                    </span>
                  </div>
                </div>

                <button className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold opacity-70 hover:opacity-100 nm-button transition-all">
                  <span>Open note</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
