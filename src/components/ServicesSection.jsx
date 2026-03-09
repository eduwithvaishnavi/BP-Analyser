import React, { useRef } from 'react';
import { Activity, Beaker, Crosshair, ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function ServicesSection() {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.service-card', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 75%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out'
    });
  }, { scope: container });

  const cards = [
    {
      title: 'For Patients',
      bg: 'bg-[#1D322B]',
      icon: <Activity className="w-16 h-16 text-[#D5A786] opacity-80" />,
      link: 'Personalized tracking'
    },
    {
      title: 'For Clinics',
      bg: 'bg-[#253930]',
      icon: <Crosshair className="w-16 h-16 text-[#D5A786] opacity-80" />,
      link: 'Population health'
    },
    {
      title: 'For Researchers',
      bg: 'bg-[#182B24]',
      icon: <Beaker className="w-16 h-16 text-[#D5A786] opacity-80" />,
      link: 'Anonymized datasets'
    }
  ];

  return (
    <section ref={container} className="py-32 px-6 bg-[var(--color-haven-bg)]">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-6">
          <h2 className="font-[var(--font-serif)] text-4xl md:text-5xl text-[#EBE6DA] leading-tight">
            The most advanced way to predict cardiovascular risk
          </h2>
          <p className="text-[#EBE6DA] opacity-70 text-lg">
            Make proactive decisions on scalable insights that actually save lives. Everything starts and ends with continuous, accurate monitoring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <div key={i} className={`service-card ${card.bg} rounded-2xl p-8 flex flex-col items-center justify-between min-h-[320px] shadow-lg group cursor-pointer hover:-translate-y-2 transition-transform duration-300`}>
              <h3 className="font-[var(--font-serif)] text-2xl text-[#EBE6DA] w-full text-left">
                {card.title}
              </h3>
              
              <div className="flex-1 flex items-center justify-center w-full my-8 relative">
                 <div className="absolute inset-0 bg-[#EBE6DA] opacity-5 blur-xl rounded-full scale-150"></div>
                 {card.icon}
              </div>
              
              <div className="w-full flex justify-start">
                <span className="text-sm font-semibold text-[#8CACA5] group-hover:text-white transition-colors flex items-center gap-2">
                  {card.link} <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </span>
             </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
