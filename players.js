// Draws a player. Colours come from PLAYERS in doors.js.
window.drawPlayer = (name, p) => {
  const id = name.toLowerCase(), long = p.hairStyle === "ponytail", o = "#2a211f";
  const hairBack = long
    ? `<path d="M58 62C20 50 6 92 20 136c4 14 12 20 18 14-6-22 0-44 22-58z" fill="${p.hair}" stroke="${o}" stroke-width="2.5"/><path d="M22 84c-5 18-3 36 5 52" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="4" stroke-linecap="round"/><path d="M52 92C46 40 80 22 104 24c34 2 50 30 46 70z" fill="${p.hair}" stroke="${o}" stroke-width="2.5"/>`
    : "";
  const hat = long
    ? `<path d="M53 80C52 42 78 25 102 25s50 18 47 55c-8-16-20-24-47-24S62 62 53 80z" fill="${p.hair}"/><path d="M52 72c18-17 78-18 97-1l-1-13c-20-15-76-15-95 1z" fill="${p.cap}" stroke="${o}" stroke-width="2.5"/><path d="M60 68c18-12 64-13 82 0 12 2 18 8 16 13-30-12-84-12-114 1-3-6 4-13 16-14z" fill="${p.cap}" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/><path d="M66 69c20-8 50-9 70-1" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<path d="M52 92c-3-20 0-34 6-42h86c6 8 9 22 6 42-5-3-7-12-8-22-26-8-56-8-82 0-1 10-3 19-8 22z" fill="${p.hair}" stroke="${o}" stroke-width="2"/><path d="M53 64C50 34 74 18 101 18s51 16 48 46c-28-11-68-11-96 0z" fill="${p.cap}" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/><path d="M78 58c4-12 42-12 46 0-14-3-32-3-46 0z" fill="${p.skin}" stroke="${o}" stroke-width="2"/><path d="M101 18v28M74 26c-6 8-9 18-9 30M128 26c6 8 9 18 9 30" stroke="${o}" stroke-opacity=".35" stroke-width="2" fill="none"/>`;
  const eye = (x) => `<ellipse cx="${x}" cy="97" rx="9" ry="10.5" fill="#fff" stroke="${o}" stroke-width="2"/><circle cx="${x + 2}" cy="98" r="5.4" fill="${p.eyes}"/><circle cx="${x + 2}" cy="98" r="2.8" fill="#15100f"/><circle cx="${x + 4}" cy="95.500" r="1.8" fill="#fff"/>` + (long ? `<path d="M${x - 10} 93q10-11 20 0" fill="none" stroke="${o}" stroke-width="3.2" stroke-linecap="round"/>` : "");
  const brow = long ? `<path d="M73 83q9-5 17-1M112 82q9-4 17 1" fill="none" stroke="${p.hair}" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M70 83q10-7 20-1M112 82q10-6 20 1" fill="none" stroke="${p.hair}" stroke-width="6" stroke-linecap="round"/>`;
  const bottoms = long
    ? `<path d="M74 200h54l13 34c-22 8-58 8-80 0z" fill="${p.bottom}" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/><path d="M88 206l-6 29M101 206v33M114 206l6 29" stroke="${o}" stroke-opacity=".3" stroke-width="2"/>`
    : `<path d="M70 198h62l6 44h-31l-6-22-6 22H64z" fill="${p.bottom}" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const torso = long ? "M78 152c8 7 38 7 46 0l7 8-4 42H75l-4-42z" : "M68 154c12-7 24-8 33-8s21 1 33 8l-2 48H70z";
  const sleeve = long ? "" : `<path d="M70 154c-12 3-17 14-18 24l17 5zM132 154c12 3 17 12 18 22l-17 6z" fill="${p.top}" stroke="${o}" stroke-width="2.500" stroke-linejoin="round"/>`;
  const limb = (d, w) => `<path d="${d}" fill="none" stroke="${o}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${p.skin}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 230 290" role="img" aria-label="Cartoon of ${name} holding a tennis racquet">
  <defs><radialGradient id="${id}-f" cx=".4" cy=".35" r=".75"><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#6b2d1a" stop-opacity=".28"/></radialGradient>
  <pattern id="${id}-s" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0H6M0 0V6" stroke="#f6f5e8" stroke-width="1.3"/></pattern></defs>
  <ellipse cx="112" cy="276" rx="70" ry="9" fill="#0b1a12" opacity=".38"/>
  <g class="body">${hairBack}
  ${limb("M86 222L80 262", 14)}${limb("M116 222L124 262", 14)}
  <path d="M73 250l15 2-2 14H71zM117 252l15-2 2 16h-16z" fill="#f7f7f2" stroke="${o}" stroke-width="2"/>
  <path d="M60 276c-2-10 8-14 14-14h13c3 5 3 10 2 14zM117 276c-1-4-1-9 2-14h13c6 0 16 4 14 14z" fill="#fbfbf8" stroke="${o}" stroke-width="2.500" stroke-linejoin="round"/><path d="M60 275h29M117 275h29" stroke="${p.cap}" stroke-width="4"/>
  ${limb("M74 164L56 186L70 204", 12)}
  ${bottoms}<path d="${torso}" fill="${p.top}" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/>
  ${long ? `<path d="M80 153c0-8 3-12 4-14M122 153c0-8-3-12-4-14" stroke="${p.top}" stroke-width="7"/>` : `<path d="M86 148l15 14 15-14" fill="none" stroke="${o}" stroke-width="2.500"/>`}
  <path d="M90 130h22v20c-6 7-16 7-22 0z" fill="${p.skin}" stroke="${o}" stroke-width="2"/><path d="M90 139c8 6 15 6 22 0v-8H90z" fill="#6b2d1a" opacity=".3"/>
  <ellipse cx="53" cy="100" rx="8" ry="12" fill="${p.skin}" stroke="${o}" stroke-width="2.500"/><ellipse cx="149" cy="100" rx="8" ry="12" fill="${p.skin}" stroke="${o}" stroke-width="2.500"/>
  <path d="M54 84c0-34 22-50 47-50s47 16 47 50c0 36-20 60-47 60S54 120 54 84z" fill="${p.skin}" stroke="${o}" stroke-width="2.500"/><path d="M54 84c0-34 22-50 47-50s47 16 47 50c0 36-20 60-47 60S54 120 54 84z" fill="url(#${id}-f)"/>
  <ellipse cx="70" cy="114" rx="9" ry="6" fill="#e0574a" opacity=".28"/><ellipse cx="132" cy="114" rx="9" ry="6" fill="#e0574a" opacity=".28"/>
  ${hat}${brow}${eye(81)}${eye(121)}
  <path d="M100 102c-4 8-5 12 2 13 3 0 5-1 6-3" fill="none" stroke="${o}" stroke-width="2.500" stroke-linecap="round"/>
  <path d="M82 121c10 5 30 5 40-1-2 13-10 18-20 18s-18-6-20-17z" fill="#7a2320" stroke="${o}" stroke-width="2.500" stroke-linejoin="round"/><path d="M84 122.500c10 4 27 4 36-.5l-2 6c-9 3-24 3-31 0z" fill="#fff"/>
  ${sleeve}
  <g class="arm">${limb("M130 164L152 184L172 170", 12)}
    <path d="M172 172L189 146" stroke="${o}" stroke-width="9" stroke-linecap="round"/><path d="M172 172L179 161" stroke="#f1efe6" stroke-width="5" stroke-linecap="round"/>
    <g transform="rotate(33 202 122)"><ellipse cx="202" cy="118" rx="21" ry="28" fill="url(#${id}-s)" stroke="${o}" stroke-width="8"/><ellipse cx="202" cy="118" rx="21" ry="28" fill="none" stroke="${p.racquet}" stroke-width="4.500"/></g>
    <circle cx="171" cy="171" r="8.5" fill="${p.skin}" stroke="${o}" stroke-width="2.500"/></g>
  </g></svg>`;
};
