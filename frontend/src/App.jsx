import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, Heart, ChevronRight, Info, AlertCircle, 
  CheckCircle2, User, Clock, Thermometer, Droplets,
  Wind, Eye, Cigarette, Beer, Dumbbell, Scale, ShieldCheck
} from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const FEATURE_CONFIG = [
  { id: 'gender', label: 'Gender', icon: User, type: 'select', options: ['Male', 'Female', 'Other'] },
  { id: 'age_group', label: 'Age Group', icon: Clock, type: 'select', options: ['18-34 years', '35-49 years', '50-64 years', '65+ years'] },
  { id: 'family_history', label: 'Family History of Hypertension', icon: Heart, type: 'select', options: ['No', 'Yes'] },
  { id: 'medical_care', label: 'Currently Under Medical Care', icon: ShieldCheck, type: 'select', options: ['No', 'Yes'] },
  { id: 'bp_medication', label: 'Currently Taking BP Medication', icon: Activity, type: 'select', options: ['No', 'Yes'] },
  { id: 'symptom_severity', label: 'Symptom Severity', icon: AlertCircle, type: 'select', options: ['None', 'Mild', 'Moderate', 'Severe'] },
  { id: 'shortness_of_breath', label: 'Shortness of Breath', icon: Wind, type: 'select', options: ['No', 'Yes'] },
  { id: 'vision_changes', label: 'Vision Changes', icon: Eye, type: 'select', options: ['No', 'Yes'] },
  { id: 'nosebleeds', label: 'Frequent Nosebleeds', icon: Droplets, type: 'select', options: ['No', 'Yes'] },
  { id: 'diagnosis_time', label: 'Time Since Diagnosis', icon: Clock, type: 'select', options: ['Less than 1 Year', '1-5 Years', '5-10 Years', '10+ Years'] },
  { id: 'systolic', label: 'Systolic Pressure', icon: Activity, type: 'number', placeholder: 'e.g. 120' },
  { id: 'diastolic', label: 'Diastolic Pressure', icon: Activity, type: 'number', placeholder: 'e.g. 80' },
  { id: 'healthy_diet', label: 'Heart-Healthy Diet', icon: Heart, type: 'select', options: ['No', 'Yes'] },
  { id: 'bmi', label: 'Body Mass Index (BMI)', icon: Scale, type: 'number', placeholder: 'e.g. 24.5' },
  { id: 'smoking', label: 'Smoking Status', icon: Cigarette, type: 'select', options: ['Never', 'Former', 'Current'] },
  { id: 'alcohol', label: 'Alcohol Consumption', icon: Beer, type: 'select', options: ['None', 'Occasional', 'Frequent'] },
  { id: 'physical_activity', label: 'Physical Activity Level', icon: Dumbbell, type: 'select', options: ['Low', 'Moderate', 'High'] }
];

export default function App() {
  const [formData, setFormData] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const container = useRef();

  useGSAP(() => {
    gsap.from('.reveal-item', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    });
  }, { scope: container });

  const handleInputChange = (id, value) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    try {
      const response = await fetch(`${apiUrl}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      setResult(data);
      
      // Result animation
      gsap.from('.result-card', {
        scale: 0.95,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(1.7)'
      });
    } catch (err) {
      console.error(err);
      alert('Error connecting to backend!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={container} className="min-h-screen bg-primary-900 text-slate-100 p-6 md:p-12 font-sans selection:bg-teal-500/30">
      {/* Header */}
      <nav className="max-w-7xl mx-auto flex justify-between items-center mb-16 reveal-item">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-teal-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/20">
            <Heart className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Hypertension Detection</h1>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Global Risk Assessment Platform</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-semibold flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-teal-400" /> Medical Grade
          </span>
          <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-semibold flex items-center gap-2">
            <Activity className="w-3 h-3 text-blue-400" /> AI-Powered
          </span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-8">
          <section className="glass-card p-8 neon-border reveal-item relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 blur-3xl rounded-full -mr-32 -mt-32"></div>
            
            <div className="flex items-start gap-4 mb-8">
              <div className="p-3 bg-teal-500/10 rounded-2xl">
                <Activity className="w-8 h-8 text-teal-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-1">Comprehensive Health Assessment</h2>
                <p className="text-slate-400">Complete our evidence-based questionnaire for personalized hypertension risk evaluation.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FEATURE_CONFIG.map((feature) => (
                <div key={feature.id} className="space-y-2 group">
                  <label className="text-sm font-semibold text-white flex items-center gap-2 group-hover:text-teal-400 transition-colors">
                    <feature.icon className="w-4 h-4" />
                    {feature.label}
                  </label>
                  {feature.type === 'select' ? (
                    <select 
                      className="input-field w-full appearance-none bg-slate-800/50"
                      onChange={(e) => handleInputChange(feature.id, e.target.value)}
                      required
                    >
                      <option value="">Select Option</option>
                      {feature.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <input 
                      type={feature.type}
                      placeholder={feature.placeholder}
                      className="input-field w-full"
                      onChange={(e) => handleInputChange(feature.id, e.target.value)}
                      required
                    />
                  )}
                </div>
              ))}
              
              <div className="md:col-span-2 pt-6">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-teal-500/20 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? 'ANALYZING...' : (
                    <>
                      <Activity className="w-5 h-5" />
                      GENERATE RISK ASSESSMENT
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Results & Info */}
        <div className="space-y-8">
          {result ? (
            <div className="result-card glass-card p-8 border-teal-500/30 bg-gradient-to-br from-teal-500/10 to-transparent">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Assessment Results</h3>
                <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase ${result.risk_level === 'LOW RISK' ? 'bg-teal-500/20 text-teal-400' : 'bg-red-500/20 text-red-400'}`}>
                  {result.risk_level}
                </span>
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-${result.color}-500/20`}>
                  <CheckCircle2 className={`w-10 h-10 text-${result.color}-400`} />
                </div>
                <div>
                  <p className="text-sm text-slate-400 font-medium">Predicted Status</p>
                  <h4 className="text-xl font-bold">{result.status}</h4>
                  <p className="text-xs text-slate-500 font-semibold mt-1">Confidence Score: {result.confidence}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h5 className="text-sm font-bold text-slate-300 flex items-center gap-2 uppercase tracking-wider">
                  <Info className="w-4 h-4" /> Clinical Recommendations
                </h5>
                {result.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-slate-800/30 rounded-xl border border-white/5">
                    <ChevronRight className="w-4 h-4 text-teal-500 mt-1 shrink-0" />
                    <p className="text-sm text-slate-300 leading-relaxed italic">"{rec}"</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-card p-8 space-y-8 reveal-item">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-blue-500" /> About This System
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Our AI-powered platform analyzes multiple cardiovascular risk factors using advanced machine learning algorithms trained on clinical data. Submit the 17 metrics to receive your assessment.
                </p>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-widest">Blood Pressure Guidelines</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <span className="text-slate-500">Normal:</span> <span className="text-right text-teal-400">&lt;120/80 mmHg</span>
                  <span className="text-slate-500">Elevated:</span> <span className="text-right text-orange-400">120-129/&lt;80 mmHg</span>
                  <span className="text-slate-500">Stage 1:</span> <span className="text-right text-orange-500">130-139/80-89 mmHg</span>
                  <span className="text-slate-500">Stage 2:</span> <span className="text-right text-red-500">≥140/90 mmHg</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 reveal-item">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-teal-900" />
            <span className="text-sm font-medium tracking-tight">© {new Date().getFullYear()} Smart Bridge Hyderabad. All rights reserved.</span>
          </div>
          <p className="text-xs font-mono uppercase tracking-widest text-slate-700">Medical-Grade AI Diagnostics v2.0.4</p>
        </div>
      </footer>
    </div>
  );
}
