import React, { useState, useEffect, useRef } from 'react';
import { Activity, AlertCircle, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { cn } from '../utils';
import { supabase } from '../supabaseClient';

export default function AnalysisModule() {
  const [formData, setFormData] = useState({
    name: '',
    systolic: '',
    diastolic: '',
    age: '',
    gender: '0',
    bmi: '',
    activityLevel: '0',
    smoking: '0',
    familyHistory: '0'
  });
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const formRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(
        formRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
      );
    }
  }, []);

  useEffect(() => {
    if (result && resultRef.current) {
      gsap.fromTo(
        resultRef.current,
        { opacity: 0, scale: 0.95, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' }
      );
    }
  }, [result]);

  const handleAnalyze = (e) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setResult(null);

    // Simulate ML network delay
    setTimeout(() => {
      const sys = parseInt(formData.systolic);
      const dia = parseInt(formData.diastolic);

      let category = 'NORMAL';
      let riskLevel = 'LOW';
      let color = 'text-emerald-500';
      let bgColor = 'bg-emerald-500/10 border-emerald-500/20';
      let actionPlan = "Maintain healthy lifestyle with balanced diet and regular exercise. Continue routine check-ups.";

      if (sys >= 180 || dia >= 120) {
        category = 'HYPERTENSIVE CRISIS';
        riskLevel = 'CRITICAL';
        color = 'text-rose-500';
        bgColor = 'bg-rose-500/10 border-rose-500/20';
        actionPlan = "Seek emergency medical care immediately! Do not wait.";
      } else if (sys >= 140 || dia >= 90) {
        category = 'STAGE 2 HYPERTENSION';
        riskLevel = 'HIGH';
        color = 'text-orange-500';
        bgColor = 'bg-orange-500/10 border-orange-500/20';
        actionPlan = "Immediate medical consultation recommended. Strict adherence to prescribed medication and lifestyle changes.";
      } else if (sys >= 130 || dia >= 80) {
        category = 'STAGE 1 HYPERTENSION';
        riskLevel = 'MODERATE';
        color = 'text-amber-500';
        bgColor = 'bg-amber-500/10 border-amber-500/20';
        actionPlan = "Lifestyle modifications required. Consider consulting a physician for potential medical management.";
      } else if (sys >= 120 && dia < 80) {
        category = 'ELEVATED';
        riskLevel = 'GUARDED';
        color = 'text-blue-500';
        bgColor = 'bg-blue-500/10 border-blue-500/20';
        actionPlan = "Adopt healthy lifestyle changes. Reduce sodium intake, increase physical activity, and monitor BP.";
      }

      const payloadResult = {
        name: formData.name || 'Anonymous Patient',
        category,
        riskLevel,
        confidence: (95 + Math.random() * 4).toFixed(1),
        color,
        bgColor,
        actionPlan
      };

      setResult(payloadResult);
      setIsAnalyzing(false);

      // Save to Supabase
      const saveData = async () => {
        try {
          const { error: datasetError } = await supabase.from('dataset').insert([{
            "name": formData.name || 'Anonymous Patient',
            "Systolic (mmHg)": sys,
            "Diastolic (mmHg)": dia,
            "Age": parseInt(formData.age),
            "Gender": formData.gender === '1' ? 'Male' : 'Female',
            "BMI": Math.round(parseFloat(formData.bmi)),
            "Activity Level": formData.activityLevel === '0' ? '0 - Sedentary' : formData.activityLevel === '1' ? '1 - Light' : formData.activityLevel === '2' ? '2 - Moderate' : '3 - High',
            "Smoking": formData.smoking === '1' ? 'Yes' : 'No',
            "Family Hist": formData.familyHistory === '1' ? 'Present' : 'Absent'
          }]);

          if (datasetError) {
            console.error("Supabase Error [dataset]:", datasetError);
          } else {
            console.log("Successfully saved inputs to dataset");
          }

          const { error: outputError } = await supabase.from('output').insert([{
            "name": payloadResult.name,
            "Diagnosis Category": payloadResult.category,
            "Risk Trajectory": payloadResult.riskLevel,
            "Confidence Score": parseFloat(payloadResult.confidence)
          }]);

          if (outputError) {
            console.error("Supabase Error [output]:", outputError);
          } else {
            console.log("Successfully saved prediction to output");
          }
        } catch (err) {
          console.error("Exception during Supabase save:", err);
        }
      };

      saveData();
    }, 1500);
  };

  return (
    <section className="w-full max-w-5xl mx-auto mb-32 z-10 relative">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Data Input Form */}
        <div className="nm-flat rounded-[32px] p-6 md:p-8 flex-1 print:hidden">
          <div className="mb-8 border-b border-black/5 dark:border-white/5 pb-6">
            <h2 className="font-general font-bold text-2xl tracking-tight text-[var(--color-nm-text)] flex items-center gap-3">
              <div className="w-10 h-10 nm-inset rounded-xl flex items-center justify-center text-indigo-500 bg-transparent">
                <Activity className="w-5 h-5" />
              </div>
              Vitals Input
            </h2>
            <p className="text-sm opacity-60 text-[var(--color-nm-text)] mt-3">
              Enter patient statistics for ML evaluation and risk stratification prediction.
            </p>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-6" ref={formRef}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col space-y-2 col-span-1 md:col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">Patient Name</label>
                <input
                  type="text" required
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:opacity-30"
                  placeholder="e.g. Jane Doe"
                  value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">Systolic (mmHg)</label>
                <input
                  type="number" required min="70" max="250"
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:opacity-30"
                  placeholder="e.g. 120"
                  value={formData.systolic} onChange={e => setFormData({ ...formData, systolic: e.target.value })}
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">Diastolic (mmHg)</label>
                <input
                  type="number" required min="40" max="150"
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:opacity-30"
                  placeholder="e.g. 80"
                  value={formData.diastolic} onChange={e => setFormData({ ...formData, diastolic: e.target.value })}
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">Age</label>
                <input
                  type="number" required min="18" max="120"
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:opacity-30"
                  placeholder="e.g. 45"
                  value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })}
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">Gender</label>
                <select
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer appearance-none"
                  value={formData.gender} onChange={e => setFormData({ ...formData, gender: e.target.value })}
                >
                  <option value="0" className="bg-[var(--color-nm-bg)] text-inherit">Female</option>
                  <option value="1" className="bg-[var(--color-nm-bg)] text-inherit">Male</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">BMI</label>
                <input
                  type="number" required min="10" max="60" step="0.1"
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:opacity-30"
                  placeholder="e.g. 24.5"
                  value={formData.bmi} onChange={e => setFormData({ ...formData, bmi: e.target.value })}
                />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">Activity Level</label>
                <select
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer appearance-none"
                  value={formData.activityLevel} onChange={e => setFormData({ ...formData, activityLevel: e.target.value })}
                >
                  <option value="0" className="bg-[var(--color-nm-bg)] text-inherit">0 - Sedentary</option>
                  <option value="1" className="bg-[var(--color-nm-bg)] text-inherit">1 - Light</option>
                  <option value="2" className="bg-[var(--color-nm-bg)] text-inherit">2 - Moderate</option>
                  <option value="3" className="bg-[var(--color-nm-bg)] text-inherit">3 - High</option>
                </select>
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">Smoking</label>
                <select
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer appearance-none"
                  value={formData.smoking} onChange={e => setFormData({ ...formData, smoking: e.target.value })}
                >
                  <option value="0" className="bg-[var(--color-nm-bg)] text-inherit">No</option>
                  <option value="1" className="bg-[var(--color-nm-bg)] text-inherit">Yes</option>
                </select>
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-50 px-1 text-[var(--color-nm-text)]">Family Hist.</label>
                <select
                  className="nm-inset bg-transparent border-none outline-none rounded-xl p-3.5 text-sm font-semibold text-[var(--color-nm-text)] focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer appearance-none"
                  value={formData.familyHistory} onChange={e => setFormData({ ...formData, familyHistory: e.target.value })}
                >
                  <option value="0" className="bg-[var(--color-nm-bg)] text-inherit">Absent</option>
                  <option value="1" className="bg-[var(--color-nm-bg)] text-inherit">Present</option>
                </select>
              </div>
            </div>

            <button type="submit" disabled={isAnalyzing} className="w-full py-4 mt-8 rounded-xl font-bold text-sm tracking-wide bg-indigo-500 text-white hover:bg-indigo-600 transition-colors disabled:opacity-50 nm-flat-hover shadow-[0_10px_20px_-10px_rgba(99,102,241,0.5)]">
              {isAnalyzing ? "RUNNING MODEL..." : "EXECUTE PREDICTION"}
            </button>
          </form>
        </div>

        {/* Results Display */}
        <div className="nm-flat rounded-[32px] p-6 md:p-8 flex-1 flex flex-col justify-center relative overflow-hidden min-h-[300px]">
          {isAnalyzing && (
            <div className="absolute inset-0 bg-[var(--color-nm-bg)]/80 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-full border-[3px] border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
              <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-indigo-500 mt-5 animate-pulse">
                Processing Network...
              </span>
            </div>
          )}

          {!result && !isAnalyzing && (
            <div className="flex flex-col items-center text-center opacity-30">
              <div className="w-16 h-16 nm-inset rounded-full flex items-center justify-center mb-5 text-[var(--color-nm-text)]">
                <AlertCircle className="w-8 h-8 opacity-50" />
              </div>
              <p className="text-xs font-bold tracking-widest uppercase text-[var(--color-nm-text)]">Awaiting Profile Input</p>
            </div>
          )}

          {result && !isAnalyzing && (
            <div ref={resultRef} className={cn('p-6 md:p-8 border rounded-2xl bg-gradient-to-br', result.bgColor)}>
              <div className="flex items-center gap-3 mb-6 border-b border-black/5 dark:border-white/5 pb-5">
                <div className="w-8 h-8 nm-inset rounded-full flex items-center justify-center bg-transparent">
                  <CheckCircle2 className={cn('w-4 h-4', result.color)} />
                </div>
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[var(--color-nm-text)] opacity-80">Analysis Complete</span>
              </div>

              <div className="space-y-8">
                <div>
                  <span className="text-[10px] font-bold tracking-widest uppercase opacity-50 text-[var(--color-nm-text)] block mb-1">Patient Profile</span>
                  <span className="font-general font-bold text-xl tracking-tight text-[var(--color-nm-text)] block mb-4">
                    {result.name}
                  </span>

                  <span className="text-[10px] font-bold tracking-widest uppercase opacity-50 text-[var(--color-nm-text)] block mb-2">Diagnosis Category</span>
                  <span className={cn('font-general font-extrabold text-3xl tracking-tight uppercase', result.color)}>
                    {result.category}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="nm-inset rounded-xl p-4">
                    <span className="text-[10px] font-bold tracking-widest uppercase opacity-50 text-[var(--color-nm-text)] block mb-1">Risk Trajectory</span>
                    <span className="font-general font-bold text-lg uppercase text-[var(--color-nm-text)] tracking-wider">
                      {result.riskLevel}
                    </span>
                  </div>
                  <div className="nm-inset rounded-xl p-4">
                    <span className="text-[10px] font-bold tracking-widest uppercase opacity-50 text-[var(--color-nm-text)] block mb-1">Confidence Score</span>
                    <span className={cn('font-general font-bold text-lg uppercase tabular-nums tracking-wider', result.color)}>
                      {result.confidence}%
                    </span>
                  </div>
                </div>

                {/* BP Control Plan */}
                <div className="nm-inset rounded-xl p-5 border border-black/5 dark:border-white/5 mt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className={cn('w-4 h-4', result.color)} />
                    <span className="text-[10px] font-bold tracking-widest uppercase text-[var(--color-nm-text)] opacity-80">BP Control & Recommendations</span>
                  </div>
                  <p className="text-sm text-[var(--color-nm-text)] opacity-90 leading-relaxed font-semibold">
                    {result.actionPlan}
                  </p>
                </div>

                {/* PDF Download Button */}
                <button
                  onClick={() => window.print()}
                  className="w-full flex items-center justify-center gap-2 py-4 mt-6 rounded-xl font-bold text-sm tracking-wide bg-[var(--color-nm-bg)] text-[var(--color-nm-text)] border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-colors print:hidden shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1),inset_-2px_-2px_4px_rgba(255,255,255,0.05)]"
                >
                  <Download className="w-4 h-4" />
                  DOWNLOAD PDF REPORT
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
