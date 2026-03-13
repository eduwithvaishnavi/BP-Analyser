import React, { useRef, useEffect, useState } from 'react';
import { Activity, UserCircle2, ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function DashboardOverlay() {
  const container = useRef();
  const [userName, setUserName] = useState('Amanda');
  const [orgName, setOrgName] = useState('Dr. Smith Clinic');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem('bp_user');
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data?.displayName) setUserName(data.displayName);
      if (data?.orgName) setOrgName(data.orgName);
    } catch {
      // Ignore malformed profile
    }
  }, []);

  useGSAP(() => {
    let mm = gsap.matchMedia();

    // Desktop: Use ScrollTrigger
    mm.add("(min-width: 769px)", () => {
      gsap.from(container.current, {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 85%',
        },
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });
    });

    // Mobile: Animate immediately without ScrollTrigger (since it's near the top)
    mm.add("(max-width: 768px)", () => {
      gsap.from(container.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.8,
        ease: 'power3.out'
      });
    });

    return () => mm.revert();
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full z-20 -mt-24 md:-mt-32 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-2xl p-6 md:p-10 border border-gray-100 flex flex-col md:flex-row gap-6 md:gap-8 hover:shadow-[0_35px_60px_-15px_rgba(0,0,0,0.1)] transition-shadow duration-500">

        {/* Left Column - Welcome */}
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex justify-center items-center text-gray-500">
              <UserCircle2 className="w-6 h-6" />
            </div>
            <h2 className="font-[var(--font-serif)] text-2xl md:text-3xl text-[var(--color-haven-bg)]">
              Good morning, {userName}!
            </h2>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--color-haven-green)]" />
              Latest Vitals Overview
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <span className="text-gray-500 text-sm">Systolic (mmHg)</span>
                <span className="font-bold text-gray-800">118</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <span className="text-gray-500 text-sm">Diastolic (mmHg)</span>
                <span className="font-bold text-gray-800">75</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-[var(--color-haven-green)] font-semibold text-sm">Resting HR</span>
                <span className="font-bold text-[var(--color-haven-green)] text-lg">62 bpm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column - Goals */}
        <div className="flex-1 space-y-4">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-full flex flex-col justify-between">
            <div>
              <h3 className="font-[var(--font-serif)] text-xl text-[var(--color-haven-bg)] mb-2">
                Find out <span className="text-[var(--color-haven-green)] italic">how</span> to optimize your health.
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Check out these personalized AI recommendations.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {['Lower sodium', 'More cardio', 'Reduce stress', 'Sleep hygiene'].map(tag => (
                  <span key={tag} className="px-3 py-1.5 bg-gray-50 text-[var(--color-haven-green)] font-medium text-xs rounded-full border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <button className="w-full bg-[var(--color-haven-bg)] text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium text-sm flex justify-center items-center gap-2">
              Explore plans <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column - Appointment Info */}
        <div className="w-full md:w-72 space-y-4">
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
            <h4 className="font-bold text-[var(--color-haven-bg)] text-sm mb-1">{orgName}</h4>
            <p className="text-gray-500 text-xs mb-4">You have an upcoming evaluation.</p>

            <div className="bg-gray-50 p-3 rounded mb-4">
              <div className="flex justify-between items-baseline">
                <span className="text-3xl font-[var(--font-serif)] text-[#E3B38A]">May 1</span>
                <span className="text-xs text-gray-500 font-medium">10:00 AM</span>
              </div>
            </div>

            <button className="w-full bg-[var(--color-haven-green)] text-white py-2.5 rounded hover:bg-[#0a473e] text-sm font-medium mb-2 transition-colors">
              Confirm Appt
            </button>
            <button className="w-full text-[var(--color-haven-green)] py-2 text-xs font-semibold hover:underline">
              Reschedule
            </button>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-600">ML Risk Status</span>
            <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded font-medium">Low Risk</span>
          </div>
        </div>

      </div>
    </section>
  );
}
