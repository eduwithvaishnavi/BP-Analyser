import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Stats() {
  const container = useRef();

  useGSAP(() => {
    gsap.utils.toArray('.stat-num').forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target'));
      const isDecimal = stat.getAttribute('data-decimal') === 'true';
      
      gsap.to(stat, {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 80%'
        },
        innerText: target,
        duration: 2.5,
        snap: { innerText: isDecimal ? 0.1 : 1 },
        ease: 'power2.out',
        onUpdate: function() {
          stat.innerHTML = isDecimal ? Number(this.targets()[0].innerText).toFixed(1) : Math.floor(this.targets()[0].innerText);
        }
      });
    });
  }, { scope: container });

  return (
    <section ref={container} className="bg-[var(--color-haven-bg)] py-20 px-6 relative z-10 border-b border-[#2b3a31]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#2b3a31]">
        
        {/* Stat 1 */}
        <div className="flex-1 text-center pt-8 md:pt-0">
          <h3 className="text-[#3EB19E] font-[var(--font-serif)] text-5xl md:text-6xl mb-2 tracking-tight">
            <span className="stat-num" data-target="1.4" data-decimal="true">0</span>M+
          </h3>
          <p className="text-[var(--color-haven-text)] opacity-70 font-medium text-sm">
            Readings Processed
          </p>
        </div>

        {/* Stat 2 */}
        <div className="flex-1 text-center pt-8 md:pt-0">
          <h3 className="text-[#EBE6DA] font-[var(--font-serif)] text-5xl md:text-6xl mb-2 tracking-tight">
            <span className="stat-num" data-target="99" data-decimal="false">0</span>%
          </h3>
          <p className="text-[var(--color-haven-text)] opacity-70 font-medium text-sm">
            ML Diagnostic<br className="hidden md:block"/> Accuracy
          </p>
        </div>

        {/* Stat 3 */}
        <div className="flex-1 text-center pt-8 md:pt-0">
          <h3 className="text-[#EBE6DA] font-[var(--font-serif)] text-5xl md:text-6xl mb-2 tracking-tight">
            <span className="stat-num" data-target="50" data-decimal="false">0</span>+
          </h3>
          <p className="text-[var(--color-haven-text)] opacity-70 font-medium text-sm">
            Biomarkers Tracked
          </p>
        </div>

      </div>
    </section>
  );
}
