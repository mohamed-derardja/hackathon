interface Props {
  className?: string;
  size?: number;
}

export function MaculaLogo({ className = "", size = 40 }: Props) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 1000 600" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer Eye Contour with integrated ECG wave */}
      <path 
        d="M330,235 
           L380,235 
           L410,200 
           L445,380 
           L470,160 
           L500,235 
           C540,180 620,155 680,235
           C640,245 580,265 570,290
           L620,300
           L650,290
           C700,275 750,290 780,235" 
        stroke="#00529C" 
        strokeWidth="28" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Lower Eye Contour */}
      <path 
        d="M335,255 
           C360,310 450,390 550,395
           C680,380 755,300 780,255" 
        stroke="#00529C" 
        strokeWidth="28" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />

      {/* Upper Eye Contour */}
      <path 
        d="M465,160 
           C550,140 660,160 780,235" 
        stroke="#00529C" 
        strokeWidth="28" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />

      {/* Pupil / Inner Iris ring */}
      <path 
        d="M490,300 
           C475,250 515,200 565,200 
           C600,200 630,220 640,250
           L595,285" 
        stroke="#00529C" 
        strokeWidth="28" 
        strokeLinecap="round"
      />

      {/* Center Pupil Circle */}
      <circle 
        cx="565" 
        cy="270" 
        r="45" 
        fill="#00529C" 
      />

      {/* Inner green node connection */}
      <circle 
        cx="580" 
        cy="255" 
        r="18" 
        fill="#76B900" 
      />
      <path 
        d="M565,270 L580,255" 
        stroke="#76B900" 
        strokeWidth="8" 
      />
      <circle 
        cx="565" 
        cy="270" 
        r="8" 
        fill="#76B900" 
      />
    </svg>
  );
}
