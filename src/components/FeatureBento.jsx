import React from 'react';
import { Activity, Database, BrainCircuit } from 'lucide-react';

const features = [
  {
    index: "01/MONITOR",
    title: "CONTINUOUS LOGGING",
    desc: "Seamlessly record systolic and diastolic levels with contextual metadata including stress, sleep, and physical exertion.",
    icon: Activity
  },
  {
    index: "02/ANALYZE",
    title: "RISK STRATIFICATION",
    desc: "Real-time categorization against AHA guidelines to identify elevated, Stage 1, Stage 2, or hypertensive crisis states immediately.",
    icon: Database
  },
  {
    index: "03/PREDICT",
    title: "ML FORECASTING",
    desc: "Leverage advanced regression models to predict future risk trajectories based on longitudinal biometric data.",
    icon: BrainCircuit
  }
];

export default function FeatureBento() {
  return (
    <section className="w-full mb-32 z-10 relative">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {features.map((item, i) => (
          <div key={i} className="luminosity-card p-10 min-h-[450px] flex flex-col justify-between group">
            
            <div className="flex justify-between items-start">
              <div className="font-[var(--font-geist-mono)] text-[11px] tracking-[0.3em] uppercase text-[var(--color-neon-text-dim)]">
                {item.index}
              </div>
              <item.icon className="w-6 h-6 text-[var(--color-neon-text-dim)] group-hover:text-[var(--color-neon-accent)] transition-colors duration-500" />
            </div>

            <div className="mt-auto">
              <h3 className="font-[var(--font-plus-jakarta)] font-extrabold text-3xl tracking-tight uppercase mb-4 text-white">
                {item.title}
              </h3>
              <p className="font-[var(--font-inter)] text-sm leading-relaxed text-[var(--color-neon-text-dim)] max-w-xs">
                {item.desc}
              </p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
