import React from "react";

export default function CircleBadge({
  text = "LOVED BY CUSTOMERS •",
  size = 120,
}: { text?: string; size?: number }) {
  const radius = (size - 8) / 2; // marge 4px
  const id = React.useId();
  // Répète le texte pour faire le tour
  const repeated = Array(6).fill(text).join(" ");

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <path id={id} d={`M ${size/2} ${size/2} m -${radius},0 a ${radius},${radius} 0 1,1 ${radius*2},0 a ${radius},${radius} 0 1,1 -${radius*2},0`} />
      </defs>
      {/* fond blanc */}
      <circle cx={size/2} cy={size/2} r={radius+4} fill="white" />
      {/* texte autour */}
      <text fill="#111" fontSize={12} fontWeight={600} letterSpacing="1.5">
        <textPath href={`#${id}`} startOffset="0%">
          {repeated}
        </textPath>
      </text>
      {/* petit pictogramme au centre */}
      <circle cx={size/2} cy={size/2} r={18} fill="#111" />
      <path d="M0 -6 L6 0 L0 6 L-6 0 Z" transform={`translate(${size/2},${size/2})`} fill="white" />
    </svg>
  );
}
