import React from 'react';

const avatars = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100"
];

export default function SocialProof() {
  return (
    <section className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center pb-32">
      
      <div className="flex -space-x-4 mb-8">
        {avatars.map((src, idx) => (
          <img 
            key={idx} 
            src={src} 
            alt="User avatar" 
            className="w-14 h-14 rounded-full border-2 border-[var(--color-neon-accent)] object-cover shadow-[0_0_15px_rgba(191,255,0,0.4)]"
          />
        ))}
      </div>
      
      <p className="font-[var(--font-geist-mono)] text-[12px] tracking-[0.2em] uppercase text-white mb-10">
        Over 50,000 high-risk individuals stabilized via ML diagnostics.
      </p>

      {/* Horizontal Form Pill */}
      <form className="glass-panel w-full max-w-2xl rounded-full p-2 flex items-center justify-between" onSubmit={e => e.preventDefault()}>
        <input 
          type="email" 
          placeholder="ENTER CLINIC OR PATIENT ID" 
          className="flex-1 bg-transparent border-none outline-none font-[var(--font-geist-mono)] text-[11px] tracking-widest uppercase text-white placeholder:text-[var(--color-neon-text-dim)] px-6"
          required
        />
        <button type="submit" className="laser-button px-8 py-4 font-[var(--font-geist-mono)] text-[10px] tracking-[0.2em] uppercase font-bold shrink-0">
          Init Sequence
        </button>
      </form>

    </section>
  );
}
