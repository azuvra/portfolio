import React, { useState, useEffect, useRef, useContext } from 'react';
import { ThemeContext } from './ThemeContext';

// --- SVG Icon Components ---

const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PauseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const SkipNextIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
  </svg>
);

const SkipPreviousIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6l-8.5 6z" />
  </svg>
);


// --- Music Player Data & Types ---

interface Track {
  title: string;
  artist: string;
  path: string; // The path to fetch from
}

const trackData = [
  { filename: 'kills.mp3', artist: "osamason" },
  { filename: 'suicide-mission.mp3', artist: "destroy lonely" },
  { filename: 'taking-to-a-ghost.mp3', artist: "osamason" },
  { filename: 'vampire-love.mp3', artist: "yung bruh" },
  { filename: 'werkin.mp3', artist: "osamason" }
];


const playlist: Track[] = trackData.map(track => {
  const title = track.filename.replace(/\.mp3$/i, '').replace(/-/g, ' ');
  return {
    title: title,
    artist: track.artist,
    path: `/storage/music/${track.filename}`
  };
});


// --- Helper Functions ---
const formatTime = (timeInSeconds: number) => {
  if (isNaN(timeInSeconds) || timeInSeconds < 0) return '00:00';
  const minutes = Math.floor(timeInSeconds / 60).toString().padStart(2, '0');
  const seconds = Math.floor(timeInSeconds % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
};


// --- Main Component ---

const MusicPlayer: React.FC = () => {
  const { accentColor } = useContext(ThemeContext);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioSrc, setAudioSrc] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Refs for Web Audio API nodes
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  const currentTrack = playlist[trackIndex];
  
  // Effect 1: Fetch the audio file
  useEffect(() => {
    let objectUrl: string | undefined;

    const loadTrack = async () => {
      setIsLoading(true);
      setAudioSrc(undefined); 
      try {
        const response = await fetch(currentTrack.path);
        if (!response.ok) {
           console.error(`Could not load track: ${currentTrack.title}.`, new Error(`Failed to fetch audio: ${response.status} ${response.statusText} for ${currentTrack.path}`));
           setIsPlaying(false);
           return;
        }
        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        setAudioSrc(objectUrl);
      } catch (error) {
        console.error(`Could not load track: ${currentTrack.title}.`, error);
        setIsPlaying(false);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadTrack();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [currentTrack]);

  // Effect 2: Manage audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => handleNext();
    const handlePlay = () => ensureAudioContextResumed();

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);

    setCurrentTime(0);
    setDuration(0);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
    };
  }, [audioSrc]); 

  // Effect 3: Control playback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioSrc) return;
  
    if (isPlaying) {
      audio.play().catch(error => {
          console.error("Audio play promise failed:", error);
          setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, audioSrc]);

  // Effect 4: Visualizer animation loop
  useEffect(() => {
    const analyser = analyserRef.current;
    const canvas = canvasRef.current;

    if (!isPlaying || !analyser || !canvas) {
        if (animationFrameIdRef.current) {
            cancelAnimationFrame(animationFrameIdRef.current);
        }
        return;
    }

    const canvasCtx = canvas.getContext('2d');
    if (!canvasCtx) return;

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
        animationFrameIdRef.current = requestAnimationFrame(draw);
        analyser.getByteFrequencyData(dataArray);

        canvasCtx.clearRect(0, 0, canvas.width, canvas.height);

        const barWidth = (canvas.width / bufferLength) * 1.5;
        let x = 0;

        const gradient = canvasCtx.createLinearGradient(0, canvas.height, 0, 0);
        gradient.addColorStop(0, accentColor); 
        gradient.addColorStop(1, '#facc15'); // Yellow
        canvasCtx.fillStyle = gradient;

        for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * canvas.height;
            canvasCtx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
            x += barWidth + 1;
        }
    };

    draw();

    return () => {
        if (animationFrameIdRef.current) {
            cancelAnimationFrame(animationFrameIdRef.current);
        }
        if(canvasCtx && canvas) {
            canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
        }
    };
}, [isPlaying, accentColor]);

  // Effect 5: Re-wire the Web Audio API source node
  useEffect(() => {
    const audioEl = audioRef.current;
    const audioCtx = audioContextRef.current;
    const analyser = analyserRef.current;

    if (audioEl && audioCtx && analyser) {
      if (sourceNodeRef.current) {
        sourceNodeRef.current.disconnect();
      }
      try {
        const newSourceNode = audioCtx.createMediaElementSource(audioEl);
        newSourceNode.connect(analyser);
        sourceNodeRef.current = newSourceNode;
      } catch(e) {
        // Can happen if element is already connected.
      }
    }
  }, [audioSrc]);

  const initAudioContext = () => {
    if (audioContextRef.current) return;
    
    const context = new (window.AudioContext || (window as any).webkitAudioContext)();
    const analyser = context.createAnalyser();
    analyser.fftSize = 256;
    analyser.connect(context.destination);

    audioContextRef.current = context;
    analyserRef.current = analyser;
  };

  const ensureAudioContextResumed = () => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
  };

  const handlePlayPause = () => {
    if (isLoading || !audioSrc) return;
    
    if (!audioContextRef.current) {
      initAudioContext();
    }
    ensureAudioContextResumed();
    
    setIsPlaying(prev => !prev);
  };

  const handleNext = () => {
    setTrackIndex(prevIndex => (prevIndex + 1) % playlist.length);
    setIsPlaying(true);
  };

  const handlePrevious = () => {
    setTrackIndex(prevIndex => (prevIndex - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
  };
  
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const progressBar = progressBarRef.current;
    const audio = audioRef.current;
    if (!progressBar || !audio || !isFinite(duration) || duration === 0) return;

    const rect = progressBar.getBoundingClientRect();
    const clickPositionX = e.clientX - rect.left;
    const percentage = clickPositionX / rect.width;
    const newTime = duration * percentage;
    
    audio.currentTime = newTime;
  };
  
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="relative z-0 w-full max-w-md p-6 bg-slate-900/60 backdrop-blur-lg border border-slate-700/50 rounded-xl shadow-2xl font-sans">
       <audio ref={audioRef} src={audioSrc} key={audioSrc} preload="metadata" crossOrigin="anonymous"/>

      <div className="flex items-center justify-center text-center h-20">
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-bold text-slate-100 truncate" style={{textTransform: 'capitalize'}}>{isLoading ? 'Loading...' : currentTrack.title}</h2>
          <p className="text-sm text-slate-300 truncate h-5" style={{textTransform: 'capitalize'}}>{currentTrack.artist}</p>
        </div>
      </div>

      <div className="w-full h-16 bg-slate-950/40 rounded-md border border-slate-700/50 my-4 flex items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} width="300" height="60" className="w-full h-full" />
      </div>

      <div>
        <div 
          ref={progressBarRef}
          onPointerDown={(e) => e.stopPropagation()} 
          onClick={handleProgressClick}
          className="w-full bg-slate-950/40 rounded-full h-2 overflow-hidden border border-slate-700/50 cursor-pointer group"
        >
          <div
            className="h-full rounded-full"
            style={{ 
                width: `${progressPercentage}%`,
                backgroundColor: accentColor
            }}
          />
        </div>
        <div className="flex justify-between items-center text-xs font-mono text-slate-400 mt-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
      
      <div className="flex justify-center items-center space-x-6 mt-4">
        <button onPointerDown={(e) => e.stopPropagation()} onClick={handlePrevious} className="text-slate-300 hover:text-white transition-colors disabled:opacity-50" disabled={isLoading} aria-label="Previous track">
          <SkipPreviousIcon className="w-6 h-6" />
        </button>
        <button
          onPointerDown={(e) => e.stopPropagation()}
          onClick={handlePlayPause}
          className="w-12 h-12 flex items-center justify-center text-black rounded-full hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50 disabled:bg-slate-500"
          style={{ backgroundColor: accentColor }}
          disabled={isLoading || !audioSrc}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <PauseIcon className="w-8 h-8" /> : <PlayIcon className="w-8 h-8" />}
        </button>
        <button onPointerDown={(e) => e.stopPropagation()} onClick={handleNext} className="text-slate-300 hover:text-white transition-colors disabled:opacity-50" disabled={isLoading} aria-label="Next track">
          <SkipNextIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default MusicPlayer;