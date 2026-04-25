import React, { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "NEON DRIFT",
    artist: "CYBER_MIND",
    art: "bg-gradient-to-br from-neon-cyan via-blue-900 to-black",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "GLITCH PROTOCOL",
    artist: "NULL_VOID",
    art: "bg-gradient-to-tr from-neon-magenta via-purple-900 to-black",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "SYNTH HORIZON",
    artist: "RETRO_WAVE",
    art: "bg-gradient-to-bl from-neon-green via-green-900 to-black",
    color: "#39ff14"
  }
];

export default function MusicPlayer({ isPlaying, setIsPlaying }: { isPlaying: boolean, setIsPlaying: (p: boolean) => void }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const currentTrack = TRACKS[currentTrackIndex];

  const handleNext = () => setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  const handlePrev = () => setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);

  return (
    <div className="w-full max-w-md p-6 bg-black/60 crt-border backdrop-blur-md">
      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-24 h-24 flex-shrink-0">
          <motion.div 
            key={currentTrack.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full h-full border-2 border-neon-cyan shadow-[0_0_10px_rgba(0,255,255,0.5)] overflow-hidden relative ${currentTrack.art}`}
          >
             <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.1),rgba(0,0,0,0.1)_1px,transparent_1px,transparent_2px)] pointer-events-none" />
             <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center">
                <div className="text-[10px] font-mono whitespace-nowrap opacity-50">TRACK_{currentTrack.id}</div>
             </div>
          </motion.div>
          {isPlaying && (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute -top-2 -right-2 bg-neon-magenta p-1 rounded-full shadow-[0_0_10px_#ff00ff]"
            >
              <Music size={12} className="text-black" />
            </motion.div>
          )}
        </div>

        <div className="flex-grow">
          <motion.h3 
            key={`${currentTrack.title}-title`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-mono text-neon-cyan truncate"
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={`${currentTrack.artist}-artist`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm font-mono text-neon-magenta opacity-80"
          >
            {currentTrack.artist}
          </motion.p>
          <div className="mt-2 flex items-center gap-2">
            <Volume2 size={14} className="text-neon-green" />
            <div className="h-1 flex-grow bg-white/10 overflow-hidden">
              <motion.div 
                className="h-full bg-neon-green shadow-[0_0_5px_#39ff14]"
                animate={{ width: isPlaying ? '100%' : '30%' }}
                transition={{ duration: isPlaying ? 30 : 0.5 }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 text-neon-cyan">
        <button onClick={handlePrev} className="hover:text-neon-magenta transition-colors">
          <SkipBack size={32} />
        </button>
        <button 
          onClick={() => setIsPlaying(!isPlaying)} 
          className="w-16 h-16 flex items-center justify-center bg-neon-cyan text-black rounded-full hover:shadow-[0_0_20px_var(--color-neon-cyan)] transition-all"
        >
          {isPlaying ? <Pause size={32} fill="black" /> : <Play size={32} className="ml-1" fill="black" />}
        </button>
        <button onClick={handleNext} className="hover:text-neon-magenta transition-colors">
          <SkipForward size={32} />
        </button>
      </div>

      <div className="mt-4 flex justify-between text-[10px] uppercase tracking-tighter text-white/40 font-mono">
        <span>Channel: 03</span>
        <span>Bitrate: 320KBPS</span>
        <span>Status: {isPlaying ? 'STREAMING' : 'STANDBY'}</span>
      </div>
    </div>
  );
}
