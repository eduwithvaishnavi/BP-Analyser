import React from 'react';
import { Home, Database, Beaker, User } from 'lucide-react';

export default function MobileNav() {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-[90%] max-w-sm rounded-[2rem] bg-[#0a0a0a]/80 backdrop-blur-[20px] border border-white/10 px-6 py-4 flex justify-between items-center shadow-2xl">
      <button className="text-[var(--color-neon-text-dim)] hover:text-[var(--color-neon-accent)] transition-colors p-2 rounded-full min-w-[48px] min-h-[48px] flex justify-center items-center">
        <Home className="w-6 h-6" />
      </button>
      <button className="text-[var(--color-neon-text-dim)] hover:text-[var(--color-neon-accent)] transition-colors p-2 rounded-full min-w-[48px] min-h-[48px] flex justify-center items-center">
        <Database className="w-6 h-6" />
      </button>
      <button className="text-[var(--color-neon-text-dim)] hover:text-[var(--color-neon-accent)] transition-colors p-2 rounded-full min-w-[48px] min-h-[48px] flex justify-center items-center">
        <Beaker className="w-6 h-6" />
      </button>
      <button className="text-[var(--color-neon-text-dim)] hover:text-[var(--color-neon-accent)] transition-colors p-2 rounded-full min-w-[48px] min-h-[48px] flex justify-center items-center">
        <User className="w-6 h-6" />
      </button>
    </nav>
  );
}
