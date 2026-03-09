import React, { useRef } from 'react';
import { HeartPulse, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Footer() {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.footer-cta', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 90%',
      },
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power4.out'
    });
  }, { scope: container });

  return (
    <footer ref={container} className="bg-[var(--color-haven-bg)] text-[#EBE6DA]">
       {/* Final CTA Box */}
       <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 border-b border-[#2b3a31]">
          <div className="footer-cta bg-[#0D5F53] rounded-[2rem] p-16 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-1000"></div>
            
            <h2 className="relative z-10 font-[var(--font-serif)] text-4xl md:text-5xl text-white mb-10 leading-tight">
              Unlock a new chapter — make<br/>cardiovascular health make sense
            </h2>
            <button className="relative z-10 bg-[var(--color-haven-bg)] text-white px-10 py-4 rounded-lg hover:bg-[#3EB19E] hover:text-[#18231C] transition-colors font-medium text-lg shadow-xl">
              Start Free Trial
            </button>
          </div>
       </div>

       {/* Links & Details */}
       <div className="max-w-6xl mx-auto px-6 py-20 pb-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 md:gap-8 border-b border-[#2b3a31] pb-20">
             
             {/* Nav Columns */}
             <div className="space-y-4">
                <h4 className="font-semibold text-sm tracking-wider text-[#3EB19E] mb-6">Users</h4>
                <ul className="space-y-3 text-sm opacity-70">
                   <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Our Platform</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">For Patients</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">For Clinics</a></li>
                </ul>
             </div>

             <div className="space-y-4">
                <h4 className="font-semibold text-sm tracking-wider text-[#3EB19E] mb-6">Resources</h4>
                <ul className="space-y-3 text-sm opacity-70">
                   <li><a href="#" className="hover:text-white transition-colors">Clinical Paper <span className="text-[10px] bg-[#E3B38A] text-black px-2 py-0.5 rounded ml-2 font-bold">NEW</span></a></li>
                </ul>
             </div>

             <div className="space-y-4">
                <h4 className="font-semibold text-sm tracking-wider text-[#3EB19E] mb-6">Support</h4>
                <ul className="space-y-3 text-sm opacity-70">
                   <li><a href="#" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Data Security</a></li>
                </ul>
             </div>

             <div className="space-y-4">
                <h4 className="font-semibold text-sm tracking-wider text-[#3EB19E] mb-6">Company</h4>
                <ul className="space-y-3 text-sm opacity-70">
                   <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Newsroom</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                   <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
             </div>

             {/* Newsletter & Logo */}
             <div className="col-span-2 md:col-span-1 flex flex-col items-start md:items-end text-left md:text-right">
                <div className="mb-10 text-[var(--color-haven-green)]">
                   <HeartPulse className="w-10 h-10" fill="currentColor" />
                </div>
                <h4 className="font-semibold text-sm mb-4">Get the latest health insights delivered</h4>
                <form className="flex w-full md:w-auto">
                   <input type="email" placeholder="Enter your email address" className="bg-[#222E27] border border-[#2b3a31] text-white px-4 py-2 rounded-l text-sm w-full md:w-48 focus:outline-none focus:border-[#3EB19E]" />
                   <button className="bg-[#0D5F53] px-4 py-2 rounded-r text-sm font-semibold hover:bg-[#0a473e] transition-colors">
                     Subscribe
                   </button>
                </form>
             </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-10 text-xs opacity-60">
             <div className="flex gap-6 mb-4 md:mb-0">
               <Twitter className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
               <Linkedin className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
               <Instagram className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
             </div>
             <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Accessibility</a>
                <a href="#" className="hover:text-white transition-colors">Conditions</a>
                <a href="#" className="hover:text-white transition-colors">Do not sell my info</a>
             </div>
             <div className="mt-4 md:mt-0">
                &copy; 2026 BP Analyser. All Rights Reserved.
             </div>
          </div>
       </div>
    </footer>
  );
}
