import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from './ThemeContext';

// --- Inlined SVG Icon Components ---

const LuaLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 50 50"
    className={className}
    fill="currentColor"
  >
    <path d="M41.5,2c-3.038,0-5.5,2.462-5.5,5.5S38.462,13,41.5,13S47,10.538,47,7.5S44.538,2,41.5,2z M24.188,2.014 c-0.445,0.017-0.892,0.046-1.342,0.088c-1.288,0.121-2.572,0.35-3.812,0.682l0.516,1.934c1.134-0.303,2.305-0.514,3.482-0.625 c0.412-0.038,0.823-0.065,1.23-0.08z M29.389,2.416l-0.381,1.965c1.561,0.302,3.089,0.785,4.541,1.434l0.816-1.826 C32.656,3.279,31.02,2.718,29.389,2.416z M14.18,4.697c-1.534,0.818-2.977,1.815-4.291,2.961l1.314,1.506 c1.199-1.047,2.519-1.955,3.918-2.701L14.18,4.697z M25,8c-9.374,0-17,7.626-17,17s7.626,17,17,17s17-7.626,17-17S34.374,8,25,8z M6.373,11.508c-1.023,1.413-1.886,2.94-2.564,4.541l1.842,0.779c0.619-1.462,1.408-2.856,2.342-4.146L6.373,11.508z M30,14 c2.761,0,5,2.239,5,5s-2.239,5-5,5s-5-2.239-5-5S27.239,14,30,14z M45.512,14.578l-1.783,0.906c0.721,1.417,1.277,2.918,1.658,4.461 l1.941-0.477C46.911,17.778,46.539,16.115,45.512,14.578z M2.336,21.055c-0.224,1.289-0.338,2.608-0.338,3.92 c0,0.426,0.011,0.854,0.035,1.285l1.998-0.111c-0.022-0.393-0.033-0.785-0.033-1.174c0-1.198,0.105-2.402,0.309-3.578 L2.336,21.055z M47.898,22.844l-1.99,0.188c0.063,0.66,0.096,1.331,0.096,1.994c0,0.922-0.063,1.854-0.184,2.77l1.982,0.264 C48.01,26.961,48.102,25.979,48.102,25C48.102,24.275,48.062,23.55,47.898,22.844z M14,24h2v8h4v2h-6V24z M32.822,25.285 c1.93,0,3.178,1.256,3.178,3.199v5.516h-2v-0.166c-0.818,0.283-1.642,0.373-2.029,0.373c-1.357,0-2.764-0.965-2.764-2.582 c0-1.984,2.01-2.535,3.338-2.9c0.527-0.145,1.153-0.325,1.42-0.518c-0.08-0.627-0.423-0.922-1.143-0.922 c-0.412,0-1.262,0.169-1.262,0.688h-2C31.18,26.173,31.561,25.285,32.822,25.285z M21,26h2v5.492c0,0.498,0.404,0.902,0.902,0.902 H24.15c1.019,0,1.848-0.828,1.848-1.846v-4.549h2v8h-2v-0.098c-0.551,0.305-1.175,0.492-1.848,0.492h-0.25 C22.302,34,21,32.698,21,31.098V26z M34,30.371c-0.304,0.102-0.614,0.194-0.926,0.279c-1.264,0.349-1.867,0.583-1.867,0.975 c0,0.567,0.756,0.582,0.764,0.582c0.644,0,1.613-0.26,2.029-0.572V30.371z M4.826,30.848l-1.922,0.553 c0.482,1.672,1.158,3.293,2.008,4.814l1.746-0.975C5.889,33.849,5.27,32.455,4.826,30.848z M44.656,32.412 c-0.562,1.486-1.296,2.911-2.18,4.234l1.664,1.111c0.967-1.45,1.771-3.012,2.387-4.639L44.656,32.412z M9.436,39.104l-1.48,1.344 c1.17,1.289,2.489,2.445,3.918,3.439l1.143-1.641C11.71,41.336,10.505,40.32,9.436,39.104z M39.402,40.283 c-1.159,1.093-2.44,2.054-3.809,2.855l1.01,1.727c1.5-0.877,2.903-1.929,4.172-3.127L39.402,40.283z M17.207,44.506l-0.742,1.855 c1.618,0.649,3.309,1.111,5.031,1.375l0.305-1.975C20.23,45.52,18.788,45.099,17.207,44.506z M31.238,45.057 c-1.379,0.427-2.817,0.714-4.273,0.852l-0.414,0.035l0.164,1.994l0.439-0.039c1.592-0.151,3.165-0.464,4.676-0.932 L31.238,45.057z"></path>
  </svg>
);

const RustLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      className={className}
      fill="currentColor"
    >
      <path d="M42.164,24l1.836,-1.97l-2.185,-1.574l1.416,-2.29l-2.45,-1.117l0.942,-2.522l-2.621,-0.618l0.432,-2.658l-2.691,-0.095l-0.095,-2.691l-2.658,0.432l-0.618,-2.621l-2.522,0.942l-1.117,-2.45l-2.29,1.416l-1.573,-2.184l-1.97,1.836l-1.97,-1.836l-1.574,2.185l-2.29,-1.416l-1.117,2.45l-2.522,-0.942l-0.618,2.621l-2.658,-0.432l-0.095,2.691l-2.691,0.095l0.432,2.658l-2.621,0.618l0.942,2.522l-2.45,1.117l1.416,2.29l-2.184,1.573l1.836,1.97l-1.836,1.97l2.185,1.574l-1.416,2.29l2.45,1.117l-0.942,2.522l2.621,0.618l-0.432,2.658l2.691,0.095l0.095,2.691l2.658,-0.432l0.618,2.621l2.522,-0.942l1.117,2.45l2.29,-1.416l1.573,2.184l1.97,-1.836l1.97,1.836l1.574,-2.185l2.29,1.416l1.117,-2.45l2.522,0.942l0.618,-2.621l2.658,0.432l0.095,-2.691l2.691,-0.095l-0.432,-2.658l2.621,-0.618l-0.942,-2.522l2.45,-1.117l-1.416,-2.29l2.184,-1.573zM24,7c0.552,0 1,0.448 1,1c0,0.552 -0.448,1 -1,1c-0.552,0 -1,-0.448 -1,-1c0,-0.552 0.448,-1 1,-1zM9,18c0.552,0 1,0.448 1,1c0,0.552 -0.448,1 -1,1c-0.552,0 -1,-0.448 -1,-1c0,-0.552 0.448,-1 1,-1zM8.808,29c-0.518,-1.574 -0.808,-3.252 -0.808,-5c0,-0.704 0.061,-1.392 0.149,-2.072l2.707,-1.45c0.55,-0.294 0.824,-0.895 0.738,-1.478h1.406v10zM15,38c-0.552,0 -1,-0.448 -1,-1c0,-0.552 0.448,-1 1,-1c0.552,0 1,0.448 1,1c0,0.552 -0.448,1 -1,1zM33,38c-0.552,0 -1,-0.448 -1,-1c0,-0.552 0.448,-1 1,-1c0.552,0 1,0.448 1,1c0,0.552 -0.448,1 -1,1zM35.444,35.171l-3.112,-0.497c-0.784,-0.125 -1.521,0.409 -1.646,1.193l-0.459,2.877c-1.914,0.808 -4.018,1.256 -6.227,1.256c-2.256,0 -4.4,-0.472 -6.346,-1.314l-0.43,-2.692c-0.125,-0.784 -0.862,-1.318 -1.646,-1.193l-2.932,0.468c-0.691,-0.696 -1.319,-1.456 -1.873,-2.27h13.178v-4h-3.951v-3h2.872c5.474,0 0.987,7 8.247,7h6.108c-0.53,0.778 -1.129,1.502 -1.783,2.172zM20.238,22v-3h5.198c0.82,0 1.485,0.665 1.485,1.485v0.03c0,0.82 -0.665,1.485 -1.485,1.485zM39.927,25.436h-2.611v1.232c0,1.37 -0.854,2.332 -1.844,2.332c-2.547,0 -1.855,-3.537 -4.953,-5.08c2.312,-0.381 4.084,-2.43 4.084,-4.92c0,-2.761 -2.172,-5 -4.851,-5h-5.802h-8.168h-4.262c2.272,-2.832 5.483,-4.876 9.166,-5.652l2.297,2.297c0.561,0.561 1.471,0.561 2.032,0l2.297,-2.297c4.64,0.978 8.54,3.962 10.744,8.007l-1.167,2.178c-0.375,0.7 -0.111,1.571 0.588,1.945l2.342,1.254c0.108,0.743 0.181,1.496 0.181,2.268c0,0.485 -0.03,0.962 -0.073,1.436zM39,20c-0.552,0 -1,-0.448 -1,-1c0,-0.552 0.448,-1 1,-1c0.552,0 1,0.448 1,1c0,0.552 -0.448,1 -1,1z" />
    </svg>
);

const PythonLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 50 50"
    className={className}
    fill="currentColor"
  >
    <path d="M24.5,2c-8.69922,0 -10.5,4.49219 -10.5,7.09375v4.90625h10v1h-14.90625c-3.30078,0 -7.09375,2.60156 -7.09375,10c0,7.39844 3.79297,10 7.09375,10h5.90625v-6c0,-2.19922 1.80078,-4 4,-4h12c1.69922,0 3,-1.30078 3,-3v-12.90625c0,-3.5 -3.30078,-7.09375 -9.5,-7.09375zM20,7c1.10156,0 2,0.89844 2,2c0,1.10156 -0.89844,2 -2,2c-1.10156,0 -2,-0.89844 -2,-2c0,-1.10156 0.89844,-2 2,-2zM35,15v7c0,2.19922 -1.80078,4 -4,4h-12c-1.69922,0 -3,1.30078 -3,3v11.90625c0,3.5 3.30078,7.09375 9.5,7.09375c8.69922,0 10.5,-4.49219 10.5,-7.09375v-4.90625h-10v-1h14.90625c3.30078,0 7.09375,-2.60156 7.09375,-10c0,-7.39844 -3.79297,-10 -7.09375,-10zM30,39c1.10156,0 2,0.89844 2,2c0,1.10156 -0.89844,2 -2,2c-1.10156,0 -2,-0.89844 -2,-2c0,-1.10156 0.89844,-2 2,-2z" />
  </svg>
);


const programmingLanguages = [
  { name: 'Lua', component: LuaLogo, proficiency: 100 },
  { name: 'Rust', component: RustLogo, proficiency: 60 },
  { name: 'Python', component: PythonLogo, proficiency: 75 },
];

const spokenLanguages = [
  { name: 'English', emoji: '🇬🇧', proficiency: 100 },
  { name: 'Luxembourgish', emoji: '🇱🇺', proficiency: 100 },
  { name: 'Polish', emoji: '🇵🇱', proficiency: 85 },
  { name: 'German', emoji: '🇩🇪', proficiency: 80 },
  { name: 'French', emoji: '🇫🇷', proficiency: 50 },
];

/**
 * Parses a hex color string into an RGB object.
 * @param hex - The hex color string (e.g., "#RRGGBB").
 * @returns An object with r, g, b properties, or null.
 */
const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};


/**
 * Calculates a color by interpolating between red and a dynamic accent color.
 */
const getProficiencyColor = (percentage: number, accentColor: string): string => {
  const p = percentage / 100;

  // Start color: red-500
  const startR = 239;
  const startG = 68;
  const startB = 68;

  const endColor = hexToRgb(accentColor);
  if (!endColor) return 'rgb(239, 68, 68)'; // Fallback to default red

  const { r: endR, g: endG, b: endB } = endColor;

  const r = Math.round(startR * (1 - p) + endR * p);
  const g = Math.round(startG * (1 - p) + endG * p);
  const b = Math.round(startB * (1 - p) + endB * p);

  return `rgb(${r}, ${g}, ${b})`;
};

const GREETINGS = ["Hello,", "Moien,", "Hejka,", "Hallo,", "Bonjour,"];
const TYPING_SPEED = 150;
const DELETING_SPEED = 100;
const PAUSE_DURATION = 2000;

const InfoBox: React.FC = () => {
  const { accentColor } = useContext(ThemeContext);
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      const currentWord = GREETINGS[wordIndex];
      
      if (isDeleting) {
        setText(currentWord.substring(0, text.length - 1));
      } else {
        setText(currentWord.substring(0, text.length + 1));
      }

      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((prevIndex) => (prevIndex + 1) % GREETINGS.length);
      }
    };

    const typingTimeout = setTimeout(
      handleTyping,
      isDeleting ? DELETING_SPEED : TYPING_SPEED
    );

    return () => clearTimeout(typingTimeout);
  }, [text, isDeleting, wordIndex]);


  return (
    <div className="relative z-0 w-full max-w-md p-6 bg-slate-900/60 backdrop-blur-lg border border-slate-700/50 rounded-xl shadow-2xl font-sans">
      <h1 className="text-2xl font-bold text-slate-100 mb-2 min-h-[32px]">
        <span>{text}</span>
        <span className="typewriter-cursor">|</span>
      </h1>
      <p className="text-slate-300">
        Full-stack developer. Over 4 years of ROBLOX game developement experience. I can create anything, ranging from full games to cheats for games. As of now, I am focusing more on becoming better in other sectors and languages.
      </p>

      {/* Programming Languages */}
      <div className="mt-6 border-t border-slate-700/50 pt-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
          Language Proficiency
        </h3>
        <div className="flex flex-col space-y-4">
          {programmingLanguages.map((lang) => {
            const IconComponent = lang.component;
            const barColor = getProficiencyColor(lang.proficiency, accentColor);
            return (
              <div key={lang.name}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center space-x-3">
                    <IconComponent className="h-6 w-6 text-slate-200 opacity-90" />
                    <span className="text-slate-200 font-medium">{lang.name}</span>
                  </div>
                  <span className="text-sm font-mono text-slate-400">{lang.proficiency}%</span>
                </div>
                <div className="w-full bg-slate-950/40 rounded-full h-2 overflow-hidden border border-slate-700/50">
                  <div
                    className="h-full rounded-full"
                    style={{ 
                        width: `${lang.proficiency}%`,
                        backgroundColor: barColor 
                    }}
                    role="progressbar"
                    aria-valuenow={lang.proficiency}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${lang.name} proficiency`}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Spoken Languages */}
      <div className="mt-6 border-t border-slate-700/50 pt-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
          Spoken Languages
        </h3>
        <div className="flex flex-col space-y-4">
          {spokenLanguages.map((lang) => {
            const barColor = getProficiencyColor(lang.proficiency, accentColor);
            return (
              <div key={lang.name}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center space-x-3">
                    <span className="text-xl">{lang.emoji}</span>
                    <span className="text-slate-200 font-medium">{lang.name}</span>
                  </div>
                  <span className="text-sm font-mono text-slate-400">{lang.proficiency}%</span>
                </div>
                <div className="w-full bg-slate-950/40 rounded-full h-2 overflow-hidden border border-slate-700/50">
                  <div
                    className="h-full rounded-full"
                    style={{ 
                        width: `${lang.proficiency}%`,
                        backgroundColor: barColor 
                    }}
                    role="progressbar"
                    aria-valuenow={lang.proficiency}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${lang.name} proficiency`}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default InfoBox;