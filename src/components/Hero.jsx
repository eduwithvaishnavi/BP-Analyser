import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Hero() {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.hero-title-line', {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power4.out',
      delay: 0.5
    });

    gsap.from('.hero-subtitle', {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 1.2,
      ease: 'power3.out'
    });

    gsap.from('.hero-button', {
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      delay: 1.5,
      ease: 'back.out(1.7)'
    });
    
    gsap.to('.hero-bg-blob', {
      y: 50,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full pt-32 pb-48 md:pb-64 bg-[#0a0f1a] overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen opacity-70">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1a] to-[#040810]"></div>
          <div className="absolute top-0 left-0 w-[1px] h-[1px] bg-transparent stars-1 animate-[animStar_50s_linear_infinite]"></div>
          <div className="absolute top-0 left-0 w-[2px] h-[2px] bg-transparent stars-2 animate-[animStar_80s_linear_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/10 rounded-full blur-[120px]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(circle_at_center,black_40%,transparent_80%)]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-[var(--color-haven-green)]">
        <span className="hero-subtitle text-[#3EB19E] font-medium tracking-wide uppercase text-sm mb-4 block">Predictive Analytics</span>
        
        <h1 className="font-[var(--font-serif)] text-5xl md:text-7xl font-normal tracking-tight leading-[1.1] mb-6 text-[#D5A786] overflow-hidden py-1">
          <div className="hero-title-line">AI-Powered Blood Pressure</div>
          <div className="hero-title-line">Analysis & Stratification</div>
        </h1>
        
        <p className="hero-subtitle max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed mb-10 text-[var(--color-haven-green)] opacity-90">
          Turn continuous monitoring into predictive insights — helping you understand cardiovascular risk and increase longevity with machine learning.
        </p>

        <button className="hero-button bg-[var(--color-haven-green)] text-white px-8 py-3.5 rounded hover:bg-[#0a473e] transition-colors font-medium shadow-xl">
          Evaluate Risk
        </button>
      </div>
    </section>
  );
}
