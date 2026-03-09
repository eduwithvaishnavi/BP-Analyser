import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function ValueProposition() {
  const container = useRef();

  useGSAP(() => {
    gsap.utils.toArray('.vp-block').forEach((block, i) => {
      const isEven = i % 2 === 0;
      gsap.from(block, {
        scrollTrigger: {
          trigger: block,
          start: 'top 80%',
        },
        x: isEven ? -50 : 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });
    });
  }, { scope: container });

  const blocks = [
    {
      title: 'Understand cardiovascular trends',
      desc: 'Anticipate your patients needs years ahead of major events with machine learning. Delivered right out of the form and in their hands.',
      bg: 'bg-[#222E27]'
    },
    {
       title: 'Educate patients to drive compliance',
       desc: 'Position your clinic to build value while offsetting risk. Deliver deeply flexible details on all active treatment options.',
       bg: 'bg-[#1C3A2F]'
    },
    {
       title: 'Present personalized health plans',
       desc: 'Combine personalized and original medical material designed for omnichannel return in the difficulty of complex regimens.',
       bg: 'bg-[#2C2930]'
    },
    {
       title: 'Fully HIPAA-compliant',
       desc: 'Maintain patient privacy at a new security tier. The interface boards the output flawlessly and complies with end-to-end encryption.',
       bg: 'bg-[#3A2320]'
    }
  ];

  return (
    <section ref={container} className="py-24 px-6 bg-[var(--color-haven-bg)] overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-32">
        
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-[var(--font-serif)] text-4xl mt-10 md:text-5xl text-[#EBE6DA] leading-tight">
            Generate value with your<br/>patients through an all-in-one<br/>hub for predictive health
          </h2>
        </div>

        <div className="space-y-6">
          {blocks.map((block, i) => (
             <div key={i} className={`vp-block ${block.bg} rounded-3xl overflow-hidden flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} min-h-[400px]`}>
               
               {/* Mockup Image Side */}
               <div className="w-full md:w-1/2 p-12 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 top-20 bg-black/10 mx-12 rounded-t-xl shadow-2xl border-t border-x border-white/10 flex flex-col">
                     <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5 bg-white/5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                     </div>
                     <div className="flex-1 bg-white p-6 m-4 rounded shadow">
                        <div className="w-full h-8 bg-gray-100 rounded mb-4 flex items-end">
                          <div className="h-full w-1/3 bg-blue-100 rounded-s"></div>
                          <div className="h-4/5 w-1/3 bg-purple-100"></div>
                          <div className="h-full w-1/3 bg-green-100 rounded-e"></div>
                        </div>
                        <div className="w-3/4 h-32 bg-gray-200 rounded"></div>
                     </div>
                  </div>
               </div>

               {/* Text Side */}
               <div className="w-full md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
                 <h3 className="font-[var(--font-serif)] text-3xl md:text-4xl text-[#EBE6DA] mb-6 leading-tight">
                   {block.title}
                 </h3>
                 <p className="text-[#EBE6DA] opacity-70 text-lg leading-relaxed max-w-md">
                   {block.desc}
                 </p>
               </div>

             </div>
          ))}
        </div>

      </div>
    </section>
  );
}
