import { useState, useRef } from "react";
import { Play, Pause, Music, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function MusicPlayer() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.div 
      initial={false}
      animate={{ width: isCollapsed ? 220 : Math.min(320, window.innerWidth * 0.86) }}
      className="fixed left-4 bottom-4 md:left-6 md:bottom-6 bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl rounded-2xl p-4 z-[1000] overflow-hidden"
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
          <Music className="w-4 h-4 text-[#ff4d6d]" />
          <span className="text-sm text-white/90 truncate">
            for <b className="text-[#ff4d6d]">jamela</b> • play your vibe
          </span>
        </div>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="bg-transparent border border-white/10 text-white rounded-xl p-1.5 hover:border-[#ff4d6d]/80 hover:scale-105 transition-all"
        >
          {isCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="pt-2 flex items-center gap-3"
          >
            <button 
              onClick={togglePlay}
              className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#ff4d6d] to-[#a8143c] flex items-center justify-center text-white shadow-lg shadow-[#ff4d6d]/30 hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
            </button>
            <div className="flex-1 bg-white/10 h-2 rounded-full overflow-hidden relative">
              <div className="absolute top-0 left-0 h-full bg-[#ff4d6d] w-1/3 rounded-full animate-pulse" />
            </div>
            
            {/* Audio element pointing to a placeholder royalty-free track since we can't upload arbitrary MP3s */}
            <audio ref={audioRef} preload="none" loop>
              <source src="https://cdn.pixabay.com/audio/2022/10/25/audio_2452c93b6e.mp3" type="audio/mpeg" />
            </audio>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
