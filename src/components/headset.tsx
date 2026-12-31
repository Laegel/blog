const Headset = () => (
  <svg viewBox="0 0 600 320" role="img" aria-label="Une usine vue par les deux yeux d'un casque VR">
    <rect width="600" height="320" rx="120" fill="#1d172c"/>
    <clipPath id="oeil-gauche">
    <rect x="24" y="20" width="268" height="280" rx="96"/>
    </clipPath>
    <g clipPath="url(#oeil-gauche)">
    <rect x="24" y="20" width="268" height="280" fill="#f2b25c"/>
    <circle cx="216.4" cy="100" r="34" fill="#fff0c4"/>
    <path d="M7.2 200q70-70 140-20t170-20v160H4z" fill="#c9793f"/>
    <g transform="translate(32.0 0)">
    <path d="M60 110h34v110H60zM104 80h26v140h-26z" fill="#5d5470"/>
    <path d="M60 110h12v110H60zM104 80h9v140h-9z" fill="#877c9c"/>
    <path d="M44 170h110v60H44z" fill="#e27a2d"/>
    <path d="M44 170h110v12H44z" fill="#ffa552"/>
    </g>
    <path d="M14 300L166.8 214h60L314 300z" fill="#1d172c"/>
    <path d="M84 300l96.8 -84h30l32 84z" fill="#39324d"/>
    <g fill="#39b1a7">
    <path d="M181.6 246h34v26h-34z"/>
    </g>
    <path d="M181.6 246h34v8h-34z" fill="#8fe3da"/>
    </g>
    <clipPath id="oeil-droit">
    <rect x="308" y="20" width="268" height="280" rx="96"/>
    </clipPath>
    <g clipPath="url(#oeil-droit)">
    <rect x="308" y="20" width="268" height="280" fill="#f2b25c"/>
    <circle cx="495.6" cy="100" r="34" fill="#fff0c4"/>
    <path d="M284.8 200q70-70 140-20t170-20v160H288z" fill="#c9793f"/>
    <g transform="translate(300.0 0)">
    <path d="M60 110h34v110H60zM104 80h26v140h-26z" fill="#5d5470"/>
    <path d="M60 110h12v110H60zM104 80h9v140h-9z" fill="#877c9c"/>
    <path d="M44 170h110v60H44z" fill="#e27a2d"/>
    <path d="M44 170h110v12H44z" fill="#ffa552"/>
    </g>
    <path d="M298 300L425.2 214h60L598 300z" fill="#1d172c"/>
    <path d="M368 300l71.2 -84h30l48 84z" fill="#39324d"/>
    <g fill="#39b1a7">
    <path d="M430.4 246h34v26h-34z"/>
    </g>
    <path d="M430.4 246h34v8h-34z" fill="#8fe3da"/>
    </g>
  </svg>
);

export default Headset;
