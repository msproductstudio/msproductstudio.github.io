// Shared geometry keeps the header symbol and the exploded view in register.
const shape = "M0 220V0H62L132 89 202 0H264V220H201V95L132 181 63 95V220Z";
const notch = "M94 0H170L132 49Z";
export function Monogram(){
  return <svg viewBox="0 0 264 220" width="38" height="32" aria-hidden="true">
    <path d={shape} fill="currentColor"/><path d={notch} fill="#315bfd"/>
  </svg>
}

export default function Blueprint() {
  const square = "M-22 -20H286V240H-22Z";
  const project = "matrix(.8 .42 -.8 .42 272 42)";
  return <svg aria-hidden="true" focusable="false" className="drawing" viewBox="0 0 580 480" fill="none">
    <defs>
      <linearGradient id="face" x1=".15" y1="0" x2=".7" y2="1">
        <stop stopColor="#668eff"/><stop offset=".56" stopColor="#315bfd"/><stop offset="1" stopColor="#1644dd"/>
      </linearGradient>
      <linearGradient id="side"><stop stopColor="#07153c"/><stop offset="1" stopColor="#1433a3"/></linearGradient>
      <linearGradient id="glass" x2=".8" y2="1"><stop stopColor="#fafcff"/><stop offset="1" stopColor="#e1eaff"/></linearGradient>
      <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#7f9ace" opacity=".54"/></pattern>
      <pattern id="blueprint" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 22V0H22" stroke="#aec3f8" strokeWidth="1"/></pattern>
      <radialGradient id="fade"><stop offset=".37" stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <mask id="spot"><rect width="580" height="480" fill="url(#fade)"/></mask>
      <g id="cut"><path d={shape}/><path d={notch}/></g>
      <g id="reg"><path d="M-6 0H6M0 -6V6" stroke="#406afb" strokeWidth="1.4"/></g>
      <g id="sheet" transform={project}>
        <path d={square} fill="url(#glass)" stroke="#94acf2" strokeWidth="1.3"/>
        <path d={square} fill="url(#blueprint)"/>
        <use href="#cut" stroke="#6180ec" strokeWidth="1.55"/>
      </g>
    </defs>
    <rect width="580" height="480" fill="url(#dots)" mask="url(#spot)"/>
    <g stroke="#b4c7f1" strokeWidth=".9">
      <path d="M8 250 476 4M95 454 572 204M10 216 488 467M90 5 570 257"/>
      <path d="M62 79V363M518 79V361M270 8V410M308 85V469" strokeDasharray="4 6"/>
    </g>
    <g transform="translate(0 162)"><use href="#sheet"/></g>
    <g transform="translate(0 130)">
      <g transform={project}><path d={square} fill="#112e8b" fillOpacity=".95"/><path d={square} stroke="#3452a4"/>
        <use href="#cut" fill="#4569ed"/><use href="#cut" stroke="#c1cfff" strokeWidth="1.55"/></g>
    </g>
    <g transform="translate(0 94)"><use href="#sheet"/></g>
    <g stroke="#6588fb" strokeDasharray="3 4">
      <path d="M96 134V297M272 42V204M483 153V315M307 245V406M146 161V323M257 218V380"/>
    </g>
    <g className="block">
      <g transform="translate(0 49)"><g transform={project}><use href="#cut" fill="#071c60"/></g></g>
      <path d="M96 134.4 146.4 160.86V209.86L96 183.4ZM322.4 68.04 306.4 134.82V183.82L322.4 117.04ZM256.8 218.82 307.2 245.28V294.28L256.8 267.82Z" fill="url(#side)"/>
      <path d="M146.4 160.86 246.4 108.36V157.36L146.4 209.86ZM232.8 173.46 356.8 166.32V215.32L232.8 222.46ZM307.2 245.28 483.2 152.88V201.88L307.2 294.28Z" fill="#132d8c"/>
      <path d="M246.4 108.36 232.8 173.46V222.46L246.4 157.36ZM408 113.4 338.4 118.02V167.02L408 162.4Z" fill="#0b205e"/>
      <path d="M347.2 81.48 338.4 118.02V167.02L347.2 130.48Z" fill="#153bb7"/>
      <g transform={project}>
        <path d={shape} fill="url(#face)" stroke="#527eff" strokeWidth="1.2"/>
        <path d={notch} fill="#83afff"/>
        <path d="M0 220V0H62L132 89 202 0H264" stroke="#aecaff" strokeWidth="1.6"/>
      </g>
      <path d="M307 257 483 165M307 269 483 177M307 281 483 189M146 173 244 121M146 185 242 135M146 197 237 149" stroke="#4c73e7" strokeWidth=".8" opacity=".6"/>
    </g>
    <use href="#reg" x="62" y="79"/><use href="#reg" x="518" y="79"/><use href="#reg" x="62" y="363"/><use href="#reg" x="518" y="361"/>
    <path d="M68 382 218 461M369 460 526 377" stroke="#9cb4f7"/>
    <path d="M64 385 72 379M214 464 222 458M365 457 373 463M522 374 530 380" stroke="#365ef5"/>
  </svg>
}
