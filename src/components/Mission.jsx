import React, { useRef } from 'react';
import { ShieldAlert, Heart, ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Mission() {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.mission-card', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
      scale: 0.9,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'back.out(1.7)'
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-32 px-6 bg-[#1f1a16] overflow-hidden">
       <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-20 mission-card">
             <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-[#EBE6DA]">
               We're on a mission to make<br/>predicting hypertension simple
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
             {/* Card 1 */}
             <div className="mission-card bg-[#18181A] rounded-2xl p-10 flex flex-col items-center text-center hover:bg-[#1f1f22] transition-colors">
                <div className="w-24 h-24 bg-gray-800 rounded-3xl mb-8 flex items-center justify-center">
                   <ShieldAlert className="w-10 h-10 text-rose-500/80" />
                </div>
                <h3 className="font-[var(--font-serif)] text-2xl text-white mb-4">Who we are</h3>
                <p className="text-gray-400 text-sm max-w-xs mx-auto leading-relaxed">
                   BP Analyser was founded on the premise that predicting cardiovascular risk shouldn't feel like a black box. It shouldn't be this hard.
                </p>
             </div>

             {/* Card 2 */}
             <div className="mission-card bg-[#18181A] rounded-2xl p-10 flex flex-col items-center text-center hover:bg-[#1f1f22] transition-colors">
                <div className="w-24 h-24 bg-gray-800 rounded-3xl mb-8 flex items-center justify-center relative">
                   <Heart className="w-10 h-10 text-rose-500/80" />
                   <Heart className="w-6 h-6 text-rose-400/50 absolute top-4 right-4 animate-ping" />
                </div>
                <h3 className="font-[var(--font-serif)] text-2xl text-white mb-4">Hear from our clinicians</h3>
                <p className="text-gray-400 text-sm max-w-xs mx-auto leading-relaxed">
                   We work with top tier clinics helping them increase diagnostic completion times directly from their EHR workflows.
                </p>
             </div>
          </div>

          {/* Bottom Full Width Card */}
          <div className="mission-card bg-[#1D1714] rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between border border-white/5 hover:border-white/10 transition-colors">
             <div className="max-w-xl">
               <h3 className="font-[var(--font-serif)] text-3xl text-white mb-6">See our latest clinical logic</h3>
               <p className="text-gray-400 text-md leading-relaxed mb-6">
                 We're busy updating our open-source models to help you implement tech working with patients — and a good outcome.
               </p>
               <span className="text-[#D5A786] font-semibold text-sm flex items-center gap-2 hover:text-white transition-colors cursor-pointer w-fit group">
                  Read clinical paper <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
               </span>
             </div>
             
             {/* Placeholder for floating person image */}
             <div className="mt-10 md:mt-0 w-64 h-64 bg-[#2C3E36] rounded-full border border-gray-600 flex items-end justify-center overflow-hidden">
                <div className="w-48 h-56 bg-[#4A6B5C] rounded-t-full flex items-end justify-center">
                   <div className="w-24 h-24 bg-gray-300 rounded-full mb-32 relative">
                      <div className="absolute right-0 bottom-0 w-12 h-12 bg-gray-800 rounded-full border-4 border-[#2C3E36]"></div>
                   </div>
                </div>
             </div>
          </div>

       </div>
    </section>
  );
}
