import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, HeartPulse, X, Menu } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const healthConditions = [
  'Breast Cancer',
  'Cancer Care',
  "Caregiving for Alzheimer's Disease",
  'Chronic Kidney Disease',
  'Chronic Obstructive Pulmonary Disease (COPD)',
  'Digestive Health',
  'Eye Health',
  'Heart Health',
  'Menopause',
  'Mental Health',
  'Migraine',
  'Multiple Sclerosis (MS)',
  "Parkinson's Disease",
  'Psoriasis',
  'Rheumatoid Arthritis (RA)',
  'Sleep Health',
  'Type 2 Diabetes',
  'Weight Management',
];

const conditionSpotlights = [
  {
    title: 'Controlling Ulcerative Colitis',
    color: 'from-[#0b8ca1] via-[#15b6c9] to-[#ff8e72]',
  },
  {
    title: 'Navigating Life with Bipolar Disorder',
    color: 'from-[#ffb94d] via-[#ffd98a] to-[#0b8ca1]',
  },
  {
    title: 'Mastering Geographic Atrophy',
    color: 'from-[#f0a63a] via-[#ffd970] to-[#f06d3a]',
  },
  {
    title: 'Managing Type 2 Diabetes',
    color: 'from-[#e5672f] via-[#f0bc74] to-[#0a7da8]',
  },
];

const FeaturesColumns = [
  {
    title: 'AI Analysis',
    showAll: true,
    items: [
      'Predictive Risk Modeling',
      'Trend Pattern Recognition',
      'Automated Anomaly Detection',
      'Telemetry Gap Analysis',
      'Medication Efficacy Scoring',
    ],
  },
  {
    title: 'Stratification',
    items: [
      'Urgent Patient Triage',
      'High-Risk Cohort Management',
      'Stability Tracking',
      'Clinical Queue Prioritization',
      'Demographic Risk Profiling',
    ],
  },
  {
    title: 'Clinical Operations',
    items: [
      'Nurse Outreach Window',
      'Provider Case Review',
      'Weekly Cohort Export',
      'Escalation Protocols',
      'Care Plan Adjustments',
    ],
  },
  {
    title: 'Device Management',
    items: [
      'Home Cuff Sync Status',
      'Device Battery Alerts',
      'Connection Diagnostics',
      'Hardware Pulse Metrics',
    ],
  },
];

const wellnessTopics = [
  'CBD', 'Fitness', 'Healthy Aging', 'Hearing', 'Mental Well-Being', 'Nutrition', 'Parenthood',
  'Recipes', 'Sexual Health', 'Skin Care', 'Sleep Health', 'Vitamins and Supplements', "Women's Wellness"
];

const productReviews = [
  'At-Home Testing', "Men's Health", 'Mental Health', 'Nutrition', 'Sleep', 'Vitamins and Supplements', "Women's Health"
];

const featuredPrograms = [
  { title: 'Your Guide to Glucose Health', img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=100&q=80' },
  { title: 'Inflammation and Aging', img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=100&q=80' },
  { title: 'Cold & Flu Season Survival Guide', img: 'https://images.unsplash.com/photo-1584308666744-24d59f298909?w=100&q=80' },
  { title: "She's Good for Real", img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=100&q=80' }
];

export default function Navbar({ onExploreDashboard, onLogin, onLogout, isLoggedIn, onInsightsClick }) {
  const container = useRef();
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useGSAP(() => {
    gsap.from('.nav-item', {
      y: -50,
      opacity: 0,
      stagger: 0.1,
      ease: 'power3.out',
      duration: 1,
      delay: 0.2,
    });

    const heartTl = gsap.timeline({ repeat: -1 });
    heartTl.to('.logo-icon', { scale: 1.25, duration: 0.15, ease: 'power2.out' })
      .to('.logo-icon', { scale: 1, duration: 0.15, ease: 'power2.in' })
      .to('.logo-icon', { scale: 1.15, duration: 0.15, ease: 'power2.out' })
      .to('.logo-icon', { scale: 1, duration: 0.5, ease: 'power2.in' });
  }, { scope: container });

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (container.current && !container.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const conditionColumns = [
    healthConditions.slice(0, 5),
    healthConditions.slice(5, 12),
    healthConditions.slice(12),
  ];

  const isHealthMenuOpen = openMenu === 'health';
  const isWellnessMenuOpen = openMenu === 'Wellness';
  const isFeaturesMenuOpen = openMenu === 'Features';
  const isAnyMenuOpen = Boolean(openMenu) || isMobileMenuOpen;

  const handleProtectedAction = (action) => {
    if (!isLoggedIn) {
      onLogin(action);
    } else {
      action();
    }
  };

  return (
    <nav ref={container} className={`fixed top-0 left-0 w-full z-50 px-8 py-5 transition-all duration-300 text-white ${isMobileMenuOpen ? 'bg-black mix-blend-normal' : isAnyMenuOpen ? 'mix-blend-normal' : 'mix-blend-difference'}`}>
      {isAnyMenuOpen && (
        <div className={`fixed inset-0 top-[72px] backdrop-blur-[3px] ${isHealthMenuOpen ? 'bg-[rgba(71,34,124,0.72)]' : isWellnessMenuOpen ? 'bg-[rgba(255,182,193,0.72)]' : 'bg-[rgba(18,67,145,0.72)]'}`} />
      )}

      <div className="relative max-w-7xl mx-auto flex items-center justify-between gap-6">
        <div className="nav-item flex items-center gap-2 shrink-0">
          <HeartPulse className="logo-icon w-6 h-6 text-red-500 origin-center drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]" strokeWidth={2.5} />
          <span className="font-semibold text-xl tracking-tight hidden sm:inline">BP Analyser</span>
        </div>

        <div className="hidden min-[960px]:flex items-center justify-center absolute left-1/2 -translate-x-1/2 pointer-events-auto nav-item gap-4 lg:gap-8 font-medium text-sm lg:text-[15px] text-[#EBE6DA]/60 w-max">
          <button
            onClick={() => handleProtectedAction(() => setOpenMenu((current) => current === 'health' ? null : 'health'))}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors ${isHealthMenuOpen ? 'bg-[#6f42c1] text-white shadow-[0_10px_30px_rgba(111,66,193,0.45)]' : 'hover:bg-white/10 hover:text-white'}`}
          >
            Health Conditions
            <ChevronDown className={`h-4 w-4 transition-transform ${isHealthMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          <button
            onClick={() => handleProtectedAction(() => setOpenMenu((current) => current === 'Wellness' ? null : 'Wellness'))}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors ${isWellnessMenuOpen ? 'bg-[#ffb6c1] text-black shadow-[0_10px_30px_rgba(255,182,193,0.45)]' : 'hover:bg-white/10 hover:text-white'}`}
          >
            Wellness
            <ChevronDown className={`h-4 w-4 transition-transform ${isWellnessMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          <button
            onClick={() => handleProtectedAction(() => setOpenMenu((current) => current === 'Features' ? null : 'Features'))}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors ${isFeaturesMenuOpen ? 'bg-[#1d5fd1] text-white shadow-[0_10px_30px_rgba(29,95,209,0.45)]' : 'hover:bg-white/10 hover:text-white'}`}
          >
            Features
            <ChevronDown className={`h-4 w-4 transition-transform ${isFeaturesMenuOpen ? 'rotate-180' : ''}`} />
          </button>
          <button onClick={() => handleProtectedAction(onExploreDashboard)} className="relative text-white font-semibold transition-colors">
            Dashboard
            <span className="absolute -bottom-[6px] left-0 w-full h-[3px] bg-[#3EB19E]" />
          </button>
        </div>

        <div className="flex items-center gap-3 lg:gap-6 shrink-0 z-50">
          {!isLoggedIn ? (
            <button onClick={() => onLogin()} className="hidden min-[400px]:block nav-item font-medium text-[15px] text-[#EBE6DA]/80 hover:text-white transition-colors">Login</button>
          ) : (
            <button onClick={onLogout} className="hidden min-[400px]:block nav-item font-medium text-[15px] text-[#EBE6DA]/80 hover:text-white transition-colors">Logout</button>
          )}
          <button onClick={() => handleProtectedAction(onExploreDashboard)} className="nav-item bg-[#3EB19E] text-white px-4 py-2 lg:px-5 lg:py-2.5 rounded font-bold hover:bg-[#2c8e7e] transition-colors shadow-lg shadow-[#3EB19E]/20 text-sm whitespace-nowrap">
            Start Analysis
          </button>

          <button
            className="min-[960px]:hidden text-[#EBE6DA] hover:text-white p-1 nav-item"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isHealthMenuOpen && (
        <div className="absolute top-full left-0 w-full px-8 pt-4 mix-blend-normal text-[#111111]">
          <div className="max-w-7xl mx-auto relative rounded-[28px] border border-[#d6d0c3] bg-[#e7e0d2] shadow-[0_30px_80px_rgba(0,0,0,0.28)] overflow-hidden">
            <div className="absolute left-[190px] top-0 h-5 w-5 -translate-y-1/2 rotate-45 border-l border-t border-[#d6d0c3] bg-[#e7e0d2]" />

            <div className="flex items-start justify-between gap-8 px-10 py-8">
              <div className="min-w-0 flex-1">
                <div className="mb-8 flex items-center justify-between gap-6 border-b border-[#837e74] pb-6">
                  <h3 className="text-[2rem] font-semibold tracking-tight text-[#171717]">Health Conditions</h3>
                  <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#5a564d] hover:text-black transition-colors">
                    All
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-10 text-left">
                  {conditionColumns.map((column, columnIndex) => (
                    <div key={columnIndex} className="space-y-5">
                      {column.map((condition) => (
                        <button
                          key={condition}
                          className="block text-left text-[1.05rem] leading-snug text-[#1d1d1b] hover:text-[#0D5F53] transition-colors"
                        >
                          {condition}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <aside className="w-[300px] shrink-0 border-l border-[#c8c0b2] pl-10">
                <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#837e74] pb-6">
                  <h4 className="text-[1.65rem] font-semibold tracking-tight text-[#171717]">Condition Spotlight</h4>
                  <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#5a564d] hover:text-black transition-colors">
                    All
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-6">
                  {conditionSpotlights.map((spotlight) => (
                    <div key={spotlight.title} className="flex items-center gap-4">
                      <div className={`h-18 w-18 flex-none rounded-full bg-gradient-to-br ${spotlight.color} p-[6px] shadow-[0_10px_24px_rgba(0,0,0,0.14)]`}>
                        <div className="flex h-full w-full items-center justify-center rounded-full bg-[#eadfcb] text-[10px] font-bold uppercase tracking-[0.18em] text-[#1d1d1b]">
                          Care
                        </div>
                      </div>
                      <button className="text-left text-[1rem] font-medium leading-snug text-[#1d1d1b] hover:text-[#0D5F53] transition-colors">
                        {spotlight.title}
                      </button>
                    </div>
                  ))}
                </div>
              </aside>

              <button
                onClick={() => setOpenMenu(null)}
                className="absolute right-6 top-6 rounded-full p-2 text-[#4e4b44] hover:bg-black/5 hover:text-black transition-colors"
                aria-label="Close health conditions menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {isFeaturesMenuOpen && (
        <div className="absolute top-full left-0 w-full px-8 pt-4 mix-blend-normal text-[#111111]">
          <div className="max-w-7xl mx-auto relative rounded-[28px] border border-[#d6d0c3] bg-[#e7e0d2] shadow-[0_30px_80px_rgba(0,0,0,0.28)] overflow-hidden">
            <div className="absolute left-[404px] top-0 h-5 w-5 -translate-y-1/2 rotate-45 border-l border-t border-[#d6d0c3] bg-[#e7e0d2]" />

            <div className="flex items-start gap-12 px-10 py-8">
              {FeaturesColumns.map((column) => (
                <div key={column.title} className="min-w-0 flex-1">
                  <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#837e74] pb-6">
                    <h3 className="text-[1.65rem] font-semibold tracking-tight text-[#171717]">{column.title}</h3>
                    {column.showAll ? (
                      <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#5a564d] hover:text-black transition-colors">
                        All
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>

                  <div className="space-y-5">
                    {column.items.map((item) => (
                      <button
                        key={item}
                        className="block text-left text-[1.05rem] leading-snug text-[#1d1d1b] hover:text-[#124391] transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <button
                onClick={() => setOpenMenu(null)}
                className="absolute right-6 top-6 rounded-full p-2 text-[#4e4b44] hover:bg-black/5 hover:text-black transition-colors"
                aria-label="Close Features menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {isWellnessMenuOpen && (
        <div className="absolute top-full left-0 w-full px-8 pt-4 mix-blend-normal text-[#111111]">
          <div className="max-w-7xl mx-auto relative rounded-[28px] border border-[#f5e6e6] bg-[#fff0f2] shadow-[0_30px_80px_rgba(255,182,193,0.28)] overflow-hidden">
            <div className="absolute left-[300px] top-0 h-5 w-5 -translate-y-1/2 rotate-45 border-l border-t border-[#f5e6e6] bg-[#fff0f2]" />

            <div className="flex items-start gap-12 px-10 py-8">
              {/* Wellness Topics */}
              <div className="min-w-0 flex-[1.5]">
                <div className="mb-8 flex items-center justify-between border-b border-[#e5caca] pb-6">
                  <h3 className="text-[1.3rem] font-semibold tracking-tight text-[#171717]">Wellness Topics</h3>
                  <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#5a564d] hover:text-black transition-colors">
                    All <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-x-12 gap-y-5">
                  {wellnessTopics.map((topic) => (
                    <button key={topic} className="text-left text-[1.05rem] leading-snug text-[#1d1d1b] hover:text-[#e46471] transition-colors">{topic}</button>
                  ))}
                </div>
              </div>

              {/* Product Reviews */}
              <div className="min-w-0 flex-1 border-l border-[#e5caca] pl-10">
                <div className="mb-8 flex items-center justify-between border-b border-[#e5caca] pb-6">
                  <h3 className="text-[1.3rem] font-semibold tracking-tight text-[#171717]">Product Reviews</h3>
                  <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#5a564d] hover:text-black transition-colors">
                    All <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-5">
                  {productReviews.map((review) => (
                    <button key={review} className="block text-left text-[1.05rem] leading-snug text-[#1d1d1b] hover:text-[#e46471] transition-colors">{review}</button>
                  ))}
                </div>
              </div>

              {/* Featured Programs */}
              <div className="min-w-0 flex-1 border-l border-[#e5caca] pl-10">
                <div className="mb-8 flex items-center justify-between border-b border-[#e5caca] pb-6">
                  <h3 className="text-[1.3rem] font-semibold tracking-tight text-[#171717]">Featured Programs</h3>
                  <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#5a564d] hover:text-black transition-colors">
                    All <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-6">
                  {featuredPrograms.map((program) => (
                    <div key={program.title} className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-transparent group-hover:border-[#e46471] transition-colors shadow-sm">
                        <img src={program.img} alt={program.title} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[1rem] font-medium leading-snug text-[#1d1d1b] group-hover:text-[#e46471] transition-colors">{program.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setOpenMenu(null)}
                className="absolute right-6 top-6 rounded-full p-2 text-[#4e4b44] hover:bg-black/5 hover:text-black transition-colors"
                aria-label="Close Wellness menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Nav Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#000000] border-t border-white/10 p-6 flex flex-col gap-6 min-[960px]:hidden shadow-2xl animate-fade-in z-[100]">
          <button
            onClick={() => { setIsMobileMenuOpen(false); handleProtectedAction(() => setOpenMenu('health')); }}
            className="text-left font-medium text-lg text-[#EBE6DA]/80 hover:text-white flex justify-between items-center"
          >
            Health Conditions <ChevronDown className="w-5 h-5 text-white/50" />
          </button>
          <button
            onClick={() => { setIsMobileMenuOpen(false); handleProtectedAction(() => setOpenMenu('Wellness')); }}
            className="text-left font-medium text-lg text-[#EBE6DA]/80 hover:text-white flex justify-between items-center"
          >
            Wellness <ChevronDown className="w-5 h-5 text-white/50" />
          </button>
          <button
            onClick={() => { setIsMobileMenuOpen(false); handleProtectedAction(() => setOpenMenu('Features')); }}
            className="text-left font-medium text-lg text-[#EBE6DA]/80 hover:text-white flex justify-between items-center"
          >
            Features <ChevronDown className="w-5 h-5 text-white/50" />
          </button>
          <button
            onClick={() => { setIsMobileMenuOpen(false); handleProtectedAction(onExploreDashboard); }}
            className="text-left font-medium text-lg text-[#EBE6DA]/80 hover:text-white"
          >
            Dashboard
          </button>

          <div className="h-px bg-white/10 my-1" />

          {!isLoggedIn ? (
            <button onClick={() => { setIsMobileMenuOpen(false); onLogin(); }} className="text-left font-medium text-lg text-[#EBE6DA]/80 hover:text-white">Login</button>
          ) : (
            <button onClick={() => { setIsMobileMenuOpen(false); onLogout(); }} className="text-left font-medium text-lg text-[#EBE6DA]/80 hover:text-white">Logout</button>
          )}
        </div>
      )}
    </nav>
  );
}
