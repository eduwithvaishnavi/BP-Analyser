import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const defaultCategories = [
  'Newly Diagnosed',
  'Treatments',
  'Metastatic Breast Cancer',
  'Mental Well-Being',
  'Living Well',
  'Remission & Recurrence',
  'Early Detection'
];

const alternativeCategories = [
  'Hypertension Management',
  'Diet & Exercise',
  'Stress Reduction',
  'Medication Adherence',
  'Remote Monitoring'
];

const defaultArticles = {
  'Newly Diagnosed': [
    {
      title: 'A Comprehensive Guide to Breast Cancer',
      desc: 'An evidence-based guide to breast cancer. Learn more here.',
      img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
      featured: true
    },
    {
      title: 'Is Breast Cancer Genetic?',
      desc: 'Breast cancer can run in families. This is called hereditary breast...',
      img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&q=80'
    },
    {
      title: 'Understanding the Stages of Breast Cancer',
      desc: 'The stage and grade of your breast cancer can help determine...',
      img: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&q=80'
    },
    {
      title: 'All About Breast Cancer Survival Rates and Outlook',
      desc: 'Recent research suggests that about 30% of U.S. women will develop...',
      img: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&q=80'
    }
  ],
  'Treatments': [
    {
      title: 'Your Guide to Treatments for Breast Cancer: Chemo, Radiation, and...',
      desc: 'There are several breast cancer treatments options. Many people receive a combination of...',
      img: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=400&q=80',
      featured: true
    },
    {
      title: 'How Urgent Is Surgery for Breast Cancer?',
      desc: 'Recent research suggests that treating breast cancer surgery early has optimal outcomes.',
      img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&q=80'
    },
    {
      title: 'Adjuvant Therapy for Breast Cancer: What to Know',
      desc: 'If your doctor is prescribing adjuvant therapy as part of your breast cancer treatment plans...',
      img: 'https://images.unsplash.com/photo-1598256989467-3d9fc2df04f2?w=400&q=80'
    },
    {
      title: 'Which First-Line Breast Cancer Therapy Is Right for Me?',
      desc: 'There are several first line treatment approaches for early stage and metastatic therapies.',
      img: 'https://images.unsplash.com/photo-1505587043598-a6da4d6934c2?w=400&q=80'
    }
  ]
};

const alternativeArticles = {
  'Hypertension Management': [
    {
      title: 'Understanding Blood Pressure Readings: Systolic vs Diastolic',
      desc: 'An evidence-based guide to decoding your BP monitor metrics.',
      img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=800&q=80',
      featured: true
    },
    {
      title: 'Medication Adherence Tricks for Busy Lifestyles',
      desc: 'Simple strategies to remember your daily blood pressure medications.',
      img: 'https://images.unsplash.com/photo-1584308666744-24d59f298909?w=400&q=80'
    },
    {
      title: 'How Remote Monitoring Improves Outcomes',
      desc: 'Daily data syncing helps clinicians adjust meds faster than office visits.',
      img: 'https://images.unsplash.com/photo-1576091160550-2173ff9e5eb2?w=400&q=80'
    }
  ],
  'Diet & Exercise': [
    {
      title: 'The DASH Diet Explained: Foods to Focus On',
      desc: 'Dietary Approaches to Stop Hypertension can significantly lower your numbers without medication.',
      img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80',
      featured: true
    },
    {
      title: 'Sodium Hiding in Plain Sight',
      desc: 'Discover which common pantry items are secretly elevating your blood pressure.',
      img: 'https://images.unsplash.com/photo-1606859191214-25806e8e2423?w=400&q=80'
    }
  ]
};

export default function InsightsModule() {
  const container = useRef();
  const [showAlternative, setShowAlternative] = useState(false);

  const currentCategories = showAlternative ? alternativeCategories : defaultCategories;
  const currentArticles = showAlternative ? alternativeArticles : defaultArticles;

  useGSAP(() => {
    // Header Animation
    gsap.from('.header-reveal', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    });

    // Staggered Cards Animation on Scroll
    const sections = gsap.utils.toArray('.insights-section');
    sections.forEach((sec) => {
      gsap.from(sec.querySelectorAll('.article-card'), {
        scrollTrigger: {
          trigger: sec,
          start: 'top 85%',
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out'
      });
    });
  }, { scope: container, dependencies: [showAlternative] });

  return (
    <div ref={container} className="min-h-screen bg-red-800 text-red-50 font-sans pb-24 transition-colors duration-500 rounded-lg overflow-hidden">
      {/* Hero Header Section */}
      <div className="bg-red-900 w-full pt-16 pb-12 px-6 flex flex-col items-center text-center shadow-lg">
        <h1 className="header-reveal text-4xl md:text-5xl font-bold text-white mb-4 transition-all">
          {showAlternative ? 'Hypertension Insights' : 'Breast Cancer Insights'}
        </h1>
        <p className="header-reveal text-red-200 text-lg font-medium max-w-2xl mb-8 transition-all">
          {showAlternative 
            ? 'Actionable advice and research to help you manage blood pressure effectively.' 
            : 'Supporting your health & well-being at every stage of your breast cancer journey.'}
        </p>

        {/* Toggle Button */}
        <div className="header-reveal mb-12">
          <label className="flex items-center cursor-pointer relative">
            <input 
              type="checkbox" 
              className="sr-only" 
              checked={showAlternative} 
              onChange={() => setShowAlternative(!showAlternative)} 
            />
            <div className={`w-14 h-8 rounded-full transition-colors flex items-center px-1 shadow-inner ${showAlternative ? 'bg-red-500' : 'bg-red-950/80'}`}>
              <div className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform ${showAlternative ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </div>
            <span className="ml-3 text-red-100 font-bold uppercase tracking-wider text-sm">
              {showAlternative ? 'Blood Pressure Data' : 'Oncology Data'}
            </span>
          </label>
        </div>
        
        {/* Category Pills */}
        <div className="header-reveal flex flex-wrap justify-center gap-4 max-w-4xl">
          {currentCategories.map((cat, idx) => (
            <button 
              key={idx}
              className="px-6 py-3 bg-red-950/50 border border-red-500/30 text-red-100 font-semibold text-sm rounded-xl transition-all hover:bg-red-600 hover:text-white hover:border-red-400 shadow-sm hover:shadow-md hover:-translate-y-1"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-20">
        
        {/* Section Mapping */}
        {Object.entries(currentArticles).map(([category, items], sectionIdx) => (
          <section key={sectionIdx} className="insights-section space-y-8">
            <h2 className="text-sm font-bold tracking-widest uppercase text-red-300 border-b border-red-700/50 pb-2">
              {category}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Featured Article (Left Side) */}
              {items[0] && items[0].featured && (
                <div className="article-card group cursor-pointer h-full border border-red-700/30 bg-red-900/40 hover:bg-red-900/80 hover:border-red-500/50 transition-all p-3 rounded-2xl shadow-lg">
                  <div className="overflow-hidden rounded-xl mb-4 h-[300px]">
                    <img 
                      src={items[0].img} 
                      alt={items[0].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-red-50 group-hover:text-white transition-colors px-2 leading-tight">{items[0].title}</h3>
                  <p className="text-red-200 leading-relaxed px-2 pb-2">{items[0].desc}</p>
                </div>
              )}

              {/* Smaller Articles List (Right Side) */}
              <div className="space-y-6 flex flex-col justify-center">
                {items.slice(items[0].featured ? 1 : 0).map((item, idx) => (
                  <div key={idx} className="article-card group cursor-pointer flex gap-4 border border-red-700/30 bg-red-900/40 hover:bg-red-900/80 hover:border-red-500/50 transition-all p-3 rounded-2xl shadow-lg">
                    <div className="w-32 h-28 shrink-0 overflow-hidden rounded-xl">
                      <img 
                        src={item.img} 
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" 
                      />
                    </div>
                    <div className="py-1 flex flex-col justify-center">
                      <h4 className="font-bold text-lg leading-snug text-red-50 group-hover:text-white transition-colors mb-1">{item.title}</h4>
                      <p className="text-red-200 text-sm line-clamp-2 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

      </div>
    </div>
  );
}
