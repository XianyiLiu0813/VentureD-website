export function ShanghaiSkyline({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax meet" className={className} style={style} fill="currentColor" aria-hidden="true">
      <rect x="0" y="190" width="40" height="70" /><rect x="45" y="170" width="55" height="90" />
      <rect x="105" y="145" width="45" height="115" /><rect x="155" y="155" width="35" height="105" />
      <rect x="195" y="125" width="60" height="135" /><rect x="260" y="135" width="50" height="125" />
      <rect x="315" y="115" width="65" height="145" /><rect x="385" y="100" width="45" height="160" />
      {/* Oriental Pearl Tower */}
      <rect x="448" y="2" width="4" height="58" />
      <circle cx="450" cy="72" r="14" />
      <rect x="447" y="86" width="6" height="40" />
      <circle cx="450" cy="156" r="38" />
      <rect x="447" y="194" width="6" height="30" />
      <polygon points="420,260 435,195 465,195 480,260" />
      <rect x="500" y="105" width="50" height="155" /><rect x="555" y="120" width="40" height="140" />
      {/* Jin Mao Tower */}
      <rect x="597" y="215" width="58" height="45" />
      <rect x="603" y="197" width="46" height="22" /><rect x="609" y="181" width="34" height="20" />
      <rect x="614" y="167" width="24" height="17" /><rect x="618" y="155" width="16" height="15" />
      <rect x="621" y="145" width="10" height="13" /><rect x="623" y="136" width="6" height="12" />
      <rect x="625" y="90" width="2" height="49" />
      {/* Shanghai World Financial Center */}
      <rect x="680" y="110" width="38" height="150" />
      <polygon points="680,110 718,110 712,65 686,65" />
      <rect x="696" y="55" width="6" height="12" />
      {/* Shanghai Tower */}
      <polygon points="765,260 785,260 781,15 769,15" />
      <rect x="773" y="6" width="4" height="12" />
      <rect x="820" y="115" width="55" height="145" /><rect x="880" y="130" width="45" height="130" />
      <rect x="930" y="120" width="60" height="140" /><rect x="995" y="145" width="48" height="115" />
      <rect x="1048" y="155" width="42" height="105" /><rect x="1095" y="135" width="55" height="125" />
      <rect x="1155" y="160" width="44" height="100" /><rect x="1204" y="170" width="40" height="90" />
      <rect x="1249" y="150" width="58" height="110" /><rect x="1312" y="168" width="44" height="92" />
      <rect x="1361" y="178" width="40" height="82" /><rect x="1406" y="168" width="34" height="92" />
      <rect x="0" y="257" width="1440" height="4" />
    </svg>
  );
}

const TRAILS = [
  "M-60 330 C 280 300, 520 120, 860 150 S 1320 260, 1520 90",
  "M-60 360 C 320 330, 600 170, 900 190 S 1300 300, 1520 150",
  "M-60 300 C 240 260, 480 60, 820 100 S 1280 210, 1520 30",
  "M-60 390 C 360 370, 660 230, 960 240 S 1340 330, 1520 220",
];

export function LightTrails({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMid slice" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vd-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="0.35" stopColor="#6366f1" />
          <stop offset="0.7" stopColor="#a855f7" />
          <stop offset="1" stopColor="#ec4899" stopOpacity="0.2" />
        </linearGradient>
        <filter id="vd-glow" x="-10%" y="-50%" width="120%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g filter="url(#vd-glow)" opacity="0.55">
        {TRAILS.map((d, i) => <path key={i} d={d} stroke="url(#vd-trail)" strokeWidth={i === 0 ? 10 : 6} />)}
      </g>
      <g opacity="0.85">
        {TRAILS.map((d, i) => <path key={i} d={d} stroke="url(#vd-trail)" strokeWidth={i === 0 ? 2 : 1} />)}
      </g>
    </svg>
  );
}
