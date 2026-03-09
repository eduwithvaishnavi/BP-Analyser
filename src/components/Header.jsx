import React from 'react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 md:px-8 py-6 w-full max-w-[1600px] mx-auto mix-blend-exclusion">
      <div className="flex items-center justify-between">
        <div className="font-[var(--font-plus-jakarta)] font-extrabold tracking-tight text-2xl uppercase">
          VitalBP<span className="text-[var(--color-neon-accent)]">_</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          {['Analysis', 'Models', 'About'].map((link) => (
            <a 
              key={link} 
              href="#" 
              className="font-[var(--font-geist-mono)] tracking-[0.3em] text-[10px] uppercase text-[var(--color-neon-text-dim)] hover:text-white transition-colors duration-300"
            >
              {link}
            </a>
          ))}
          <button className="laser-button px-6 py-3 font-[var(--font-geist-mono)] text-[10px] tracking-[0.2em] uppercase font-bold">
            Connect Log
          </button>
        </nav>
      </div>
    </header>
  );
}
