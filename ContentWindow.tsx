import React, { useState, useEffect } from 'react';

// --- Helper Types for Lanyard API ---
interface LanyardData {
  data: {
    discord_user: {
      id: string;
      username: string;
      avatar: string;
      global_name: string;
    };
    discord_status: 'online' | 'idle' | 'dnd' | 'offline';
    activities: Activity[];
  };
  success: boolean;
}

interface Activity {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  timestamps?: {
    start: number;
    end?: number;
  };
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
}

// --- Helper Components ---

/**
 * A component to display a live-updating "time elapsed" string from a start timestamp.
 */
const TimeElapsed = ({ start }: { start: number }) => {
  const [elapsed, setElapsed] = useState('');

  useEffect(() => {
    const updateElapsed = () => {
      const diff = Date.now() - start;
      const seconds = Math.floor((diff / 1000) % 60).toString().padStart(2, '0');
      const minutes = Math.floor((diff / (1000 * 60)) % 60).toString().padStart(2, '0');
      const hours = Math.floor(diff / (1000 * 60 * 60)).toString().padStart(2, '0');
      
      if (parseInt(hours) > 0) {
        setElapsed(`${hours}:${minutes}:${seconds} elapsed`);
      } else {
        setElapsed(`${minutes}:${seconds} elapsed`);
      }
    };

    updateElapsed();
    const intervalId = setInterval(updateElapsed, 1000);
    return () => clearInterval(intervalId);
  }, [start]);

  if (!elapsed) return null;

  const [timePart, textPart] = elapsed.split(' ');

  return (
    <p className="text-xs text-slate-400 mt-1">
      <span className="font-mono font-medium text-green-400">{timePart}</span>
      <span> {textPart}</span>
    </p>
  );
};

/**
 * Maps Discord status to a Tailwind CSS background color class.
 */
const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return 'bg-green-500';
    case 'idle': return 'bg-yellow-400';
    case 'dnd': return 'bg-red-500';
    default: return 'bg-slate-500';
  }
};


// --- Main Component ---

const ContentWindow: React.FC = () => {
  const [presence, setPresence] = useState<LanyardData | null>(null);
  const API_URL = 'https://api.lanyard.rest/v1/users/923474710677835806';

  useEffect(() => {
    const fetchPresence = async () => {
      try {
        const response = await fetch(API_URL);
        const data: LanyardData = await response.json();
        if (data.success) {
          setPresence(data);
        }
      } catch (error) {
        console.error("Failed to fetch Lanyard data:", error);
      }
    };

    fetchPresence();
    const intervalId = setInterval(fetchPresence, 10000); // Poll every 10 seconds

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, []);

  if (!presence) {
    return (
      <div className="relative z-0 w-full max-w-md p-6 bg-slate-900/60 backdrop-blur-lg border border-slate-700/50 rounded-xl shadow-2xl">
        <div className="animate-pulse flex flex-col space-y-4">
            <div className="flex items-center space-x-4">
                <div className="rounded-full bg-slate-700 h-16 w-16"></div>
                <div className="flex-1 space-y-2 py-1">
                    <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                    <div className="h-3 bg-slate-700 rounded w-1/2"></div>
                </div>
            </div>
            <div className="h-4 bg-slate-700 rounded w-full"></div>
             <div className="h-4 bg-slate-700 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  const { discord_user, discord_status, activities } = presence.data;
  const avatarUrl = `https://cdn.discordapp.com/avatars/${discord_user.id}/${discord_user.avatar}.png`;
  
  // Find the most relevant activity (not a custom status)
  const mainActivity = activities.find(act => act.type !== 4);

  return (
    <div className="relative z-0 w-full max-w-md p-6 bg-slate-900/60 backdrop-blur-lg border border-slate-700/50 rounded-xl shadow-2xl font-sans">
      {/* User Info Section */}
      <div className="flex items-center space-x-4 mb-4">
        <div className="relative">
          <img src={avatarUrl} alt="Discord Avatar" className="w-16 h-16 rounded-full" />
          <div className={`absolute bottom-0 right-0 w-5 h-5 rounded-full border-4 border-slate-800 ${getStatusColor(discord_status)}`} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">{discord_user.global_name}</h2>
          <p className="text-sm text-slate-400">@{discord_user.username}</p>
        </div>
      </div>

      {/* Activities Section */}
      {mainActivity && (
        <div className="mt-4">
          <h3 className="text-xs font-bold uppercase text-slate-400 mb-2">Current Activity</h3>
          <div className="flex items-center space-x-4 p-3 bg-slate-950/40 rounded-lg">
            {mainActivity.assets?.large_image && (
                <img 
                    src={mainActivity.assets.large_image.replace('mp:external/', 'https://media.discordapp.net/external/')} 
                    alt={mainActivity.assets.large_text} 
                    className="w-16 h-16 rounded-lg"
                />
            )}
            <div className="flex-1 text-left">
              <p className="font-bold text-slate-100">{mainActivity.name}</p>
              {mainActivity.details && <p className="text-sm text-slate-300">{mainActivity.details}</p>}
              {mainActivity.state && <p className="text-sm text-slate-300">{mainActivity.state}</p>}
              {mainActivity.timestamps?.start && <TimeElapsed start={mainActivity.timestamps.start} />}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentWindow;