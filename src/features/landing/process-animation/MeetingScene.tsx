interface PersonProps {
  x: number;
  direction: 1 | -1;
  hair: string;
  top: string;
  legs: string;
  longHair?: boolean;
}

function Person({ x, direction, hair, top, legs, longHair = false }: PersonProps) {
  return (
    <g transform={`translate(${x} 392) scale(${direction} 1)`}>
      <path d="M-62 -20Q-72 70 -60 108M-58 108L-64 218M-20 108L-12 218M-60 108H-6" fill="none" stroke="#8b6446" strokeWidth="7" strokeLinecap="round" />
      <path d="M-30 88Q10 78 48 90Q58 96 56 112L50 206" fill="none" stroke={legs} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 214H66" stroke="#4a1a28" strokeWidth="10" strokeLinecap="round" />
      {longHair ? (
        <path d="M-6 -168C-52 -168 -54 -116 -50 -80C-48 -50 -62 -30 -52 -14C-30 -2 -10 -22 -8 -60Z" fill={hair} />
      ) : (
        <circle cx="-30" cy="-152" r="19" fill={hair} />
      )}
      <path d="M-4 -96V-70H16V-96Z" fill="#dca98a" />
      <path d="M-8 -78Q-40 -70 -46 -30L-50 92H18L26 -30Q24 -70 16 -78L6 -62Z" fill={top} stroke="#bfa390" />
      <ellipse cx="8" cy="-126" rx="30" ry="35" fill="#eabb9c" />
      <path d="M-23 -122C-30 -172 34 -178 40 -138C18 -136 4 -146 -2 -160C-4 -142 -12 -130 -23 -122Z" fill={hair} />
      <path d="M13 -125q5 4 10 0M28 -125q4 3 7 0M17 -108q7 7 15 0" fill="none" stroke="#6b3a2c" strokeWidth="1.8" strokeLinecap="round" />
      {longHair ? <path d="M-6 -76Q-16 -20 -10 40M16 -76Q24 -30 18 30" fill="none" stroke="#f2cf6b" strokeWidth="6" /> : null}
      <path d="M-18 -52Q-30 6 0 22L52 8" fill="none" stroke={top} strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="58" cy="7" r="8.5" fill="#eabb9c" />
    </g>
  );
}

export function MeetingScene() {
  return (
    <g data-part="meet" className="font-display italic">
      <Person x={88} direction={1} hair="#3b2219" top="#fffaf2" legs="#b99a72" longHair />
      <Person x={312} direction={-1} hair="#7a4a2b" top="var(--primary)" legs="#dfc1b4" />
      <path d="M200 420V604M166 610H234" stroke="#8b6446" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="200" cy="414" rx="82" ry="12" fill="#a77c5a" />
      <ellipse cx="200" cy="409" rx="82" ry="11" fill="#c59a75" />
      <path d="M143 388h20v10q0 10 -10 10t-10 -10zM237 388h20v10q0 10 -10 10t-10 -10zM175 406L181 394H223L217 406Z" fill="#fffaf2" stroke="var(--primary)" strokeWidth="1.5" />
      <g className="hidden sm:inline" fontSize="28">
        <g data-part="question">
          <rect x="-266" y="236" width="270" height="62" rx="31" fill="#fffdf9" />
          <path d="M-30 294l14 22l6 -26" fill="#fffdf9" />
          <text x="-131" y="276" textAnchor="middle" fill="var(--primary)">¿Cómo te imaginás?</text>
        </g>
        <g data-part="answer">
          <rect x="396" y="236" width="316" height="62" rx="31" fill="var(--primary)" />
          <path d="M430 294l-14 22l-6 -26" fill="var(--primary)" />
          <text x="554" y="276" textAnchor="middle" fill="var(--on-primary)">Romántico, con encaje</text>
        </g>
      </g>
    </g>
  );
}
