import { ink } from "./art";

/** Céu, sol, morros e baobá do início. A base termina na cor do gramado da trilha. */
export function Scene() {
  return (
    <svg aria-hidden viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
      <rect width="1200" height="420" fill="#bfe6f7" />
      <g className="origin-center animate-[sun_60s_linear_infinite] [transform-box:fill-box]">
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x="981" y="10" width="8" height="26" rx="4" fill={ink.sun} transform={`rotate(${i * 30} 985 92)`} />)}
      </g>
      <circle cx="985" cy="92" r="46" fill={ink.sun} />
      <g fill={ink.white} opacity=".9" className="animate-[drift_16s_ease-in-out_infinite]">
        <path d="M640 96a24 24 0 0 1 46-9 20 20 0 0 1 34 13 17 17 0 0 1-4 34h-70a20 20 0 0 1-6-38ZM180 70a18 18 0 0 1 35-7 15 15 0 0 1 26 10 13 13 0 0 1-3 26h-53a15 15 0 0 1-5-29Z" />
      </g>
      <path d="M0 270c140-90 280-80 420-20s300 50 440-20 250-60 340-10v200H0Z" fill="#8fcf8e" />
      <path d="M0 330c180-70 340-50 520-10s420 30 680-30v130H0Z" fill="#6fbf7a" />
      {/* Baobá */}
      <path d="M1010 372c10-40 6-70-6-110l-44-34m50 26-8-50m16 48 34-46m-30 60 60-30" fill="none" stroke={ink.bark} strokeWidth="16" strokeLinecap="round" />
      <path d="M996 378c10-50 6-90 0-130h54c-8 40-8 84 8 130Z" fill={ink.bark} />
      <g fill={ink.leaf}><ellipse cx="950" cy="218" rx="46" ry="26" /><ellipse cx="1010" cy="190" rx="54" ry="30" /><ellipse cx="1072" cy="196" rx="50" ry="28" /><ellipse cx="1112" cy="224" rx="40" ry="22" /></g>
      {/* Casinhas, à esquerda para a Kofa não cobrir */}
      <g transform="translate(-140 0)">
      <path d="M170 262h70v54h-70Z" fill={ink.coral} /><path d="m160 264 45-36 45 36Z" fill={ink.line} /><path d="M196 288h18v28h-18Z" fill={ink.sun} />
      <path d="M262 274h56v44h-56Z" fill={ink.sun} /><path d="m254 276 36-30 36 30Z" fill={ink.berry} /><path d="M282 294h16v24h-16Z" fill={ink.line} />
      </g>
      <path d="M0 386c200-34 420-22 640-8s400 6 560-14v56H0Z" fill="#c9e8b4" />
    </svg>
  );
}
