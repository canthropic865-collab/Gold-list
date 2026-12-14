/* GOLDLIST — registro de trilhas, padrões de candles e utilidades */
window.TRACKS = {};

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* Padrões de candles: o=abertura, f=fechamento, h=máxima, l=mínima */
const PATTERNS = {
  'doji':            [{o:50,f:50,h:60,l:40},{o:50,f:50.5,h:62,l:38},{o:50,f:49.5,h:61,l:39}],
  'martelo':         [{o:55,f:48,h:57,l:46},{o:52,f:46,h:53,l:28},{o:46,f:52,h:54,l:44}],
  'estrela cadente': [{o:44,f:52,h:54,l:42},{o:54,f:56,h:78,l:52},{o:56,f:50,h:58,l:48}],
  'engolfo de alta': [{o:52,f:46,h:54,l:44},{o:44,f:60,h:62,l:42}],
  'engolfo de baixa':[{o:46,f:54,h:56,l:44},{o:56,f:40,h:58,l:38}],
  'três soldados':   [{o:40,f:47,h:49,l:38},{o:47,f:54,h:56,l:45},{o:54,f:62,h:64,l:52}],
  'marubozu':        [{o:45,f:50,h:56,l:34},{o:34,f:56,h:56,l:34}],
  'topo duplo':      [{o:40,f:55,h:57,l:38},{o:55,f:48,h:57,l:46},{o:48,f:54,h:56,l:46},{o:54,f:44,h:56,l:42},{o:44,f:36,h:46,l:34}],
  'trend de alta':   [{o:30,f:38,h:40,l:28},{o:38,f:46,h:48,l:36},{o:46,f:55,h:57,l:44},{o:55,f:64,h:66,l:53}],
  'trend de baixa':  [{o:64,f:55,h:66,l:53},{o:55,f:46,h:57,l:44},{o:46,f:38,h:48,l:36},{o:38,f:30,h:40,l:28}]
};

const LEVELS = ['Iniciante','Intermediário','Avançado','Profissional'];
const RANK_AI = ['Curioso','Cientista de IA','Arquiteto de IA','Mestre da IA'];
const RANK_TRADE = ['Novato','Trader','Operador Sênior','Mestre do Mercado'];
const RANK_INVEST = ['Novato','Investidor','Carteira Sênior','Mestre do Mercado'];
const TRACK_ICONS = { hacker: '🛡️', ai: '🤖', trade: '📈', invest: '🏦' };
const SECTION_DIVIDERS = {
  hacker: ['Quebre a senha', 'Proteja o alvo'],
  ai: ['Treine o modelo', 'Automatize tudo'],
  trade: ['Leia o candle', 'Domine o risco'],
  invest: ['Faça render', 'Blinde o futuro']
};

/* ---------- montagem das seções (trilhas) de cada curso ----------
   Cada seção ganha nós de: treino (haltere), revisão (ícone do curso),
   baú (recompensa) e estrela final. O curso Hacker fica com 20 seções. */
function poolFor(tid) {
  const arr = [];
  TRACKS[tid].units.forEach(un => un.lessons.forEach(l => l.ex.forEach(e => arr.push(e))));
  return arr;
}
function sliceEx(pool, seed, n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(pool[Math.abs(seed * 7 + i * 11) % pool.length]);
  return out;
}
function finalizeTracks() {
  Object.values(TRACKS).forEach(tr => {
    tr.icon = TRACK_ICONS[tr.id];
    tr._pool = poolFor(tr.id);
    tr.units.forEach((un, ui) => {
      const s = ui + 1;
      un.lessons.push(
        { id: tr.id + '-t' + s, title: 'Treino', type: 'practice', xp: 10, ex: sliceEx(tr._pool, s, 4) },
        { id: tr.id + '-r' + s, title: 'Revisão', type: 'review', xp: 10, ex: sliceEx(tr._pool, s + 31, 4) },
        { id: tr.id + '-c' + s, title: 'Baú da seção', type: 'chest', xp: 0, ex: [] },
        { id: tr.id + '-f' + s, title: 'Estrela final', type: 'final', xp: 15, ex: sliceEx(tr._pool, s + 57, 3) }
      );
    });
    if (tr.id === 'hacker') {
      const lv = tr.units[tr.units.length - 1].level;
      while (tr.units.length < 20) {
        const s = tr.units.length + 1;
        tr.units.push({
          level: lv, title: 'Seção ' + s + ' — Reforço de Elite',
          desc: 'Treinos, revisões e recompensas para dominar o conteúdo.',
          lessons: [
            { id: 'h-s' + s + 'a', title: 'Treino de elite', type: 'practice', xp: 12, ex: sliceEx(tr._pool, s * 3, 5) },
            { id: 'h-s' + s + 'b', title: 'Revisão de campo', type: 'review', xp: 12, ex: sliceEx(tr._pool, s * 3 + 11, 5) },
            { id: 'h-s' + s + 'c', title: 'Baú da seção', type: 'chest', xp: 0, ex: [] },
            { id: 'h-s' + s + 'd', title: 'Estrela final', type: 'final', xp: 18, ex: sliceEx(tr._pool, s * 3 + 23, 4) }
          ]
        });
      }
    }
    tr.units.forEach((un, ui) => {
      const dv = SECTION_DIVIDERS[tr.id] || ['Treino', 'Desafio'];
      const finalIdx = un.lessons.findIndex(l => l.type === 'final');
      un.dividers = {};
      if (un.lessons.length > 2) un.dividers[2] = dv[0];
      if (finalIdx > 0) un.dividers[finalIdx] = dv[1];
    });
  });
}

function candlesSVG(cs, w = 220, h = 140) {
  const all = cs.flatMap(c => [c.h, c.l]);
  const min = Math.min(...all), max = Math.max(...all), pad = 10;
  const y = v => pad + (h - 2 * pad) * (1 - (v - min) / ((max - min) || 1));
  const cw = (w - 20) / cs.length;
  let out = '';
  cs.forEach((c, i) => {
    const x = 10 + cw * i + cw / 2;
    const up = c.f >= c.o;
    const col = up ? '#3fd463' : '#e05252';
    const top = y(Math.max(c.o, c.f)), bot = y(Math.min(c.o, c.f));
    out += `<line x1="${x}" y1="${y(c.h)}" x2="${x}" y2="${y(c.l)}" stroke="${col}" stroke-width="1.5"/>` +
      `<rect x="${x - cw * .3}" y="${top}" width="${cw * .6}" height="${Math.max(bot - top, 2)}" fill="${col}" rx="1"/>`;
  });
  return `<svg class="candles" viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;background:#0d0d0d;border-radius:10px">${out}</svg>`;
}
