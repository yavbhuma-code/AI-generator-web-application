/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, Cpu, Terminal } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative bg-glitch-dark select-none">
      {/* Background Glitch Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-10 left-10 text-neon-green font-mono text-[8px] whitespace-pre">
          {`_INIT_SYSTEM_VOICE\n_LOAD_ASSETS: OK\n_MAPPED_DRIVES: B:/`}
        </div>
        <div className="absolute bottom-20 right-10 text-neon-magenta font-mono text-[8px] whitespace-pre text-right">
          {`PING: 4ms\nOS: GLITCH_VER_0.4.2\nENCRYPTION: QUANTUM`}
        </div>
      </div>

      <header className="mb-8 text-center z-10">
        <motion.h1 
          className="text-6xl md:text-7xl font-mono text-neon-cyan glitch-text tracking-tighter"
          animate={{ x: [-1, 1, -1] }}
          transition={{ duration: 0.1, repeat: Infinity }}
        >
          NEON_SNAKE
        </motion.h1>
        <div className="flex items-center justify-center gap-4 mt-2 text-neon-magenta font-mono text-sm tracking-widest uppercase">
          <span className="flex items-center gap-1"><Cpu size={14} /> CORE_ACTIVE</span>
          <span className="flex items-center gap-1"><Activity size={14} /> SCORE: {score.toString().padStart(5, '0')}</span>
        </div>
      </header>

      <main className="w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16 z-10 px-4">
        {/* Sidebar Info - Left */}
        <div className="hidden lg:flex flex-col gap-4 w-48 font-mono text-[10px] text-neon-cyan/60 uppercase">
          <div className="p-3 border border-neon-cyan/30">
            <h4 className="text-neon-cyan font-bold mb-1">COMMANDS</h4>
            <p>↑ UP_ARROW</p>
            <p>↓ DOWN_ARROW</p>
            <p>← LEFT_ARROW</p>
            <p>→ RIGHT_ARROW</p>
          </div>
          <div className="p-3 border border-neon-magenta/30">
             <h4 className="text-neon-magenta font-bold mb-1">DATA_LOG</h4>
             <div className="animate-pulse">
                {`> CONNECTION_STABLE\n> BUFFERING_NEURAL_LINK\n> READY_FOR_INPUT`}
             </div>
          </div>
        </div>

        {/* Snake Game Center */}
        <div className="flex-shrink-0">
          <SnakeGame onScoreUpdate={setScore} isMusicPlaying={isPlaying} />
        </div>

        {/* Music Player & Right Sidebar */}
        <div className="flex flex-col gap-6 w-full lg:w-auto items-center">
          <MusicPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
          
          <div className="w-full max-w-md p-4 bg-black/40 border-l-2 border-neon-green flex items-center gap-4">
             <Terminal size={24} className="text-neon-green animate-bounce" />
             <div className="font-mono text-xs text-neon-green/80">
                <span className="text-neon-green font-bold">LOG:</span> BIOME_SCAN COMPLETED. NO THREATS DETECTED.
             </div>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-12 opacity-30 font-mono text-[10px] tracking-[0.4em] uppercase text-center">
        © 2026 CYBER_CORE INDUSTRIES — ALL RIGHTS RESERVED
      </footer>

      {/* Extreme Glitch Overlays */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay">
        <motion.div 
          animate={{ opacity: [0, 0.05, 0] }}
          transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 5 }}
          className="absolute inset-0 bg-white" 
        />
        <motion.div 
          animate={{ x: [-100, 100], opacity: [0, 0.1, 0] }}
          transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 3 }}
          className="absolute top-1/3 left-0 right-0 h-2 bg-neon-cyan" 
        />
      </div>
    </div>
  );
}
