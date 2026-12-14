/* GOLDLIST — Mascote GOLD, o Leão Dourado (SVG paramétrico) */
/* expr: 'serio' | 'orgulhoso' | 'bravo' | 'comemorando'
   mode: 'gold' | 'super' | 'verde'   variant: 'hacker' | 'ai' | 'trade' | 'invest' | null */

function lionColors(mode) {
  return mode === 'gold'
    ? { l: '#F5D77A', m: '#D4AF37', d: '#B8860B', dd: '#7a5505' }
    : { l: '#7CFF9B', m: '#2ECC40', d: '#0B6B1E', dd: '#053a10' };
}

function lionSVG(opts = {}) {
  const { expr = 'serio', mode = 'gold', variant = '', bolt = false, item = false, outfit = '' } = opts;
  const c = lionColors(mode === 'verde' ? 'super' : mode);
  const gid = 'lg' + Math.random().toString(36).slice(2, 7);
  const eyes = {
    serio: '<rect x="86" y="86" width="14" height="22" rx="6" fill="#1a1200"/><rect x="140" y="86" width="14" height="22" rx="6" fill="#1a1200"/>',
    orgulhoso: '<path d="M82 96 q18 -16 36 -4" stroke="#1a1200" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M144 92 q18 -12 34 4" stroke="#1a1200" stroke-width="9" fill="none" stroke-linecap="round"/>',
    bravo: '<path d="M80 84 l28 12" stroke="#1a1200" stroke-width="9" stroke-linecap="round"/><path d="M160 84 l-28 12" stroke="#1a1200" stroke-width="9" stroke-linecap="round"/><rect x="92" y="100" width="10" height="14" rx="4" fill="#1a1200"/><rect x="138" y="100" width="10" height="14" rx="4" fill="#1a1200"/>',
    comemorando: '<circle cx="93" cy="94" r="9" fill="#1a1200"/><circle cx="147" cy="94" r="9" fill="#1a1200"/><circle cx="96" cy="91" r="3" fill="#fff"/><circle cx="150" cy="91" r="3" fill="#fff"/>'
  }[expr] || '';
  const mouth = {
    serio: '<path d="M105 128 q15 8 30 0" stroke="#1a1200" stroke-width="6" fill="none" stroke-linecap="round"/>',
    orgulhoso: '<path d="M100 124 q20 16 40 0" stroke="#1a1200" stroke-width="6" fill="none" stroke-linecap="round"/>',
    bravo: '<path d="M102 132 q9 -8 18 0 q9 -8 18 0" stroke="#1a1200" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M104 140 l8 4 M136 140 l-8 4" stroke="#1a1200" stroke-width="4" stroke-linecap="round"/>',
    comemorando: '<ellipse cx="120" cy="130" rx="16" ry="11" fill="#1a1200"/><ellipse cx="120" cy="133" rx="9" ry="5" fill="#e05252"/>'
  }[expr] || '';
  const acc0 = {
    hacker: '<path d="M70 52 q50 -34 100 0 l-10 14 q-40 -24 -80 0 z" fill="' + c.dd + '"/><rect x="84" y="88" width="72" height="26" rx="8" fill="#0b0b0b" opacity=".55"/><rect x="84" y="88" width="72" height="26" rx="8" fill="none" stroke="' + c.d + '" stroke-width="2"/><text x="120" y="106" text-anchor="middle" font-size="12" fill="' + c.l + '" font-family="monospace">&gt;_</text>',
    ai: '<g stroke="#1a1200" stroke-width="4" fill="none"><circle cx="94" cy="96" r="17"/><circle cx="146" cy="96" r="17"/><line x1="111" y1="96" x2="129" y2="96"/><line x1="77" y1="96" x2="70" y2="92"/><line x1="163" y1="96" x2="170" y2="92"/></g>',
    trade: '<path d="M120 156 l-9 14 9 34 9 -34 z" fill="' + c.dd + '" stroke="' + c.d + '" stroke-width="2"/>',
    invest: '<g><circle cx="146" cy="94" r="22" fill="none" stroke="' + c.d + '" stroke-width="4"/><line x1="146" y1="116" x2="160" y2="136" stroke="' + c.d + '" stroke-width="4"/></g>'
  }[variant] || '';
  const acc = acc0 + (outfit === 'coroa' ? '<path d="M96 58 l8 12 8 -14 8 14 8 -12 6 16 -30 0 z" fill="' + c.l + '" stroke="' + c.dd + '" stroke-width="2"/><circle cx="104" cy="62" r="2.5" fill="#e05252"/><circle cx="120" cy="58" r="2.5" fill="#3fd463"/><circle cx="136" cy="62" r="2.5" fill="#5b8dd9"/>' : '')
    + (outfit === 'oculos' ? '<g><rect x="82" y="84" width="34" height="18" rx="7" fill="#111" stroke="' + c.l + '" stroke-width="3"/><rect x="124" y="84" width="34" height="18" rx="7" fill="#111" stroke="' + c.l + '" stroke-width="3"/><line x1="116" y1="92" x2="124" y2="92" stroke="' + c.l + '" stroke-width="3"/></g>' : '');
  const held = item ? '<g transform="translate(22,128)"><rect x="0" y="0" width="26" height="34" rx="4" fill="' + c.l + '" stroke="' + c.dd + '" stroke-width="2"/><rect x="7" y="-4" width="12" height="7" rx="2" fill="' + c.d + '"/><line x1="5" y1="12" x2="21" y2="12" stroke="' + c.dd + '" stroke-width="2"/><line x1="5" y1="18" x2="21" y2="18" stroke="' + c.dd + '" stroke-width="2"/><line x1="5" y1="24" x2="15" y2="24" stroke="' + c.dd + '" stroke-width="2"/></g>' : '';
  const bolts = bolt ? '<path class="bolt" d="M6 8 l30 40 -16 4 34 44" /><path class="bolt" d="M234 6 l-26 42 16 6 -30 40"/><path class="bolt" d="M10 170 l28 -14 -8 22 30 -10"/><path class="bolt" d="M230 176 l-26 -16 6 22 -28 -12"/>' : '';
  return `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GOLD o leão">
<defs>
  <radialGradient id="mane${gid}" cx=".5" cy=".45" r=".65">
    <stop offset="0" stop-color="${c.m}"/><stop offset=".7" stop-color="${c.d}"/><stop offset="1" stop-color="${c.dd}"/>
  </radialGradient>
  <linearGradient id="face${gid}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${c.l}"/><stop offset=".55" stop-color="${c.m}"/><stop offset="1" stop-color="${c.d}"/>
  </linearGradient>
</defs>
${bolts}
<g transform="translate(0,6)">
<path fill="url(#mane${gid})" d="M120 10 l14 26 26 -16 -2 30 30 -6 -14 26 30 12 -26 16 22 22 -30 6 12 28 -30 -8 2 30 -24 -18 -10 30 -10 -30 -24 18 2 -30 -30 8 12 -28 -30 -6 22 -22 -26 -16 30 -12 -14 -26 30 6 -2 -30 26 16 z"/>
<circle cx="120" cy="118" r="62" fill="url(#face${gid})"/>
<circle cx="120" cy="118" r="62" fill="none" stroke="${c.dd}" stroke-width="2" opacity=".6"/>
<path d="M120 56 q-8 12 0 20 q8 -8 0 -20z" fill="${c.dd}"/>
${eyes}${mouth}${acc}${held}
<path d="M96 148 q24 14 48 0 l-6 12 q-18 10 -36 0z" fill="${c.dd}" opacity=".85"/>
</g></svg>`;
}

/* Variação grande para telas de plano / super */
function lionShowcase(mode) {
  return lionSVG({ expr: mode === 'gold' ? 'serio' : 'bravo', mode: mode === 'gold' ? 'gold' : 'super', bolt: mode !== 'gold' });
}
