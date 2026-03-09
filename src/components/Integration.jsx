import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Integration() {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.integration-mockup', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 70%',
      },
      x: 100,
      opacity: 0,
      rotation: 10,
      duration: 1.2,
      ease: 'power3.out'
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-24 px-6 bg-[var(--color-haven-bg)] border-b border-[#2b3a31] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#053228] rounded-[2rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-16 relative overflow-hidden">
          
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#EBE6DA 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
          </div>

          <div className="flex-1 max-w-xl relative z-10">
            <span className="text-[#3EB19E] font-medium tracking-widest uppercase text-xs mb-6 block">Interoperability</span>
            
            <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-[#EBE6DA] mb-8 leading-tight">
              BP Analyser integrates into your existing EHR workflow
            </h2>
            
            <p className="text-[#EBE6DA] opacity-80 text-lg leading-relaxed mb-10">
              Whether you want full direction over a white-label mobile app to support robust patient self-serve functions or hands-free FHIR API data syncs — a distinct MVP is ready for your existing tech stack.
            </p>

            <button className="text-[#EBE6DA] font-semibold flex items-center gap-3 hover:text-white transition-colors group px-6 py-3 bg-[var(--color-haven-bg)] rounded-lg w-fit">
              See how it works 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="integration-mockup flex-1 flex justify-center w-full relative z-10 perspective-1000">
             <div className="w-64 h-96 bg-[#EBE6DA] border-8 border-white/20 rounded-3xl shadow-2xl skew-y-3 -rotate-6 flex flex-col overflow-hidden hover:skew-y-0 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                <div className="bg-[#0D5F53] h-24 w-full flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                     <HeartIcon />
                  </div>
                </div>
                <div className="p-6 space-y-4 flex-1 bg-gradient-to-b from-white to-gray-50">
                   <div className="w-3/4 h-3 bg-rose-200 rounded"></div>
                   <div className="w-1/2 h-3 bg-rose-100 rounded"></div>
                   <div className="w-full h-24 bg-gray-100 rounded-lg mt-6 border border-gray-200 flex items-center justify-center">
                      <div className="flex gap-1 h-12 items-end">
                         <div className="w-3 bg-rose-300 rounded-t h-full"></div>
                         <div className="w-3 bg-rose-300 rounded-t h-4/5"></div>
                         <div className="w-3 bg-rose-400 rounded-t h-5/6"></div>
                         <div className="w-3 bg-rose-500 rounded-t h-full"></div>
                         <div className="w-3 bg-rose-600 rounded-t h-2/3"></div>
                      </div>
                   </div>
                   <div className="flex justify-between items-center pt-4">
                     <div className="w-8 h-8 rounded-full bg-emerald-100"></div>
                     <div className="w-20 h-8 rounded bg-[var(--color-haven-bg)]"></div>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function HeartIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
  );
}
