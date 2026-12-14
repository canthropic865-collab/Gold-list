/* GOLDLIST — estado, autenticação local, gamificação */
const State = (() => {
  const DBKEY = 'goldlist_db_v1';
  const BOTS = ['LeoDourado', 'AnaHack', 'PixelTrader', 'CryptoLina', 'NeoBit', 'MissCall', 'Torres2000', 'Vega_AI', 'GoldenEye', 'SofiaFIIs', 'TurboCapim', 'AlphaWolf'];

  function load() { try { return JSON.parse(localStorage.getItem(DBKEY)) || {}; } catch (e) { return {}; } }
  let db = load();
  const save = () => { try { localStorage.setItem(DBKEY, JSON.stringify(db)); } catch (e) { /* storage cheio */ } };

  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return 'h' + (h >>> 0).toString(36); };
  const today = () => new Date().toISOString().slice(0, 10);
  const weekId = () => { const d = new Date(); const on = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); const day = (on.getUTCDay() + 6) % 7; on.setUTCDate(on.getUTCDate() - day); return on.toISOString().slice(0, 10); };

  const blank = name => ({
    name, created: Date.now(), xp: 0, gems: 50, lives: 5, livesAt: Date.now(), livesUpdate: Date.now(),
    energy: 25, energyAt: Date.now(),
    streak: { count: 0, best: 0, last: '', freezes: 1 },
    superActive: false, superIA: false,
    courses: ['hacker'], curCourse: 'hacker',
    onb: { done: false, step: 0, course: null, source: null, reasons: [], knowledge: null },
    tracks: {}, ach: [], lessonsDone: 0, correct: 0, wrong: 0,
    mistakes: [], missions: { date: '', d: [], week: '', w: [] },
    league: { week: '', xp: 0 }, duels: { won: 0, lost: 0 },
    trade: { bal: 10000, pos: null, realized: 0, ticks: 0 },
    wallet: { cash: 10000, positions: {}, hist: [] },
    ctf: {}, settings: { sound: true, notif: false }, practiceStreak: 0,
    log: {}, streakGift: false, weekGoal: {}, society: false,
    outfits: [], outfit: null, friends: [], gifts: {}, practiceSeen: 0
  });

  const me = () => db.session || null;
  const d = () => me() ? (db.data[me()] = db.data[me()] || blank(me())) : null;

  /* conta de convidado promovida a perfil salvo (mantém todo o progresso) */
  function upgradeGuest(name, pass) {
    name = (name || '').trim();
    if (name.length < 3) return { err: 'Nome precisa de ao menos 3 caracteres.' };
    if (!pass || pass.length < 4) return { err: 'Senha precisa de ao menos 4 caracteres.' };
    db.users = db.users || {}; db.data = db.data || {};
    if (db.users[name] && name !== me()) return { err: 'Este nome já existe. Escolha outro.' };
    const old = me();
    db.users[name] = hash(pass);
    db.data[name] = db.data[old] || blank(name);
    db.data[name].name = name;
    if (old !== name) delete db.data[old];
    db.session = name; save();
    return { ok: true };
  }

  /* ---------- autenticação ---------- */
  function register(name, pass) {
    name = (name || '').trim();
    if (name.length < 3) return { err: 'Nome precisa de ao menos 3 caracteres.' };
    if (!pass || pass.length < 4) return { err: 'Senha precisa de ao menos 4 caracteres.' };
    if (db.users && db.users[name]) return { err: 'Este nome já está cadastrado. Faça login.' };
    db.users = db.users || {}; db.data = db.data || {};
    db.users[name] = hash(pass); db.data[name] = blank(name); db.session = name; save();
    return { ok: true };
  }
  function login(name, pass) {
    name = (name || '').trim();
    if (!db.users || db.users[name] !== hash(pass)) return { err: 'Nome ou senha incorretos.' };
    db.session = name; save(); return { ok: true };
  }
  function logout() { db.session = null; save(); }
  function guest() {
    const n = 'Visitante' + Math.floor(Math.random() * 9000 + 1000);
    db.users = db.users || {}; db.data = db.data || {};
    db.users[n] = hash('demo'); db.data[n] = blank(n); db.session = n; save();
  }

  /* ---------- vidas ---------- */
  function tickLives(u) {
    if (u.superActive || u.lives >= 5) { u.livesUpdate = Date.now(); return; }
    const REGEN = 15 * 60 * 1000;
    const elapsed = Date.now() - (u.livesAt || Date.now());
    if (elapsed >= REGEN) {
      u.lives = Math.min(5, u.lives + Math.floor(elapsed / REGEN));
      u.livesAt = Date.now();
    }
  }

  /* ---------- energia ---------- */
  function tickEnergy(u) {
    if (u.energy == null) { u.energy = 25; u.energyAt = Date.now(); return; }
    if (u.superActive) { u.energy = 25; return; }
    const REGEN = 10 * 60 * 1000;
    if (u.energy < 25) {
      const elapsed = Date.now() - (u.energyAt || Date.now());
      if (elapsed >= REGEN) {
        u.energy = Math.min(25, u.energy + Math.floor(elapsed / REGEN));
        u.energyAt = Date.now();
      }
    }
  }

  /* ---------- streak (por curso) ---------- */
  function curStreak(u) {
    const td = trackData(u, u.curCourse || 'hacker');
    if (!td.streak) td.streak = { count: 0, best: 0, last: '', freezes: 0 };
    return td.streak;
  }
  function tickStreak(u) {
    const st = curStreak(u);
    const t = today();
    if (st.last === t) return;
    const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (st.last === y) { /* dentro do prazo */ }
    else if (st.last && st.freezes > 0) { st.freezes--; u.log[y] = u.log[y] || { n: 0, shield: true }; }
    else if (st.last) { st.count = 0; }
  }
  function recordLog(u, shielded) {
    const t = today();
    u.log[t] = u.log[t] || { n: 0 };
    if (!shielded) u.log[t].n++;
    return u.log[t];
  }
  function weekPracticed(u) {
    const w = weekId();
    return Object.keys(u.log || {}).filter(t => t >= w && (u.log[t].n > 0 || u.log[t].shield)).length;
  }

  /* ---------- trilhas ---------- */
  function trackData(u, tid) {
    u.tracks[tid] = u.tracks[tid] || { placed: false, level: 0, done: [], ctf: [], cert: false, xp: 0, streak: { count: 0, best: 0, last: '', freezes: 0 } };
    if (!u.tracks[tid].streak) u.tracks[tid].streak = { count: 0, best: 0, last: '', freezes: 0 };
    if (u.tracks[tid].xp == null) u.tracks[tid].xp = 0;
    return u.tracks[tid];
  }
  function lessonUnlocked(tid, unitIdx, lessonIdx, td) {
    const tr = TRACKS[tid];
    if (lessonIdx === 0) return true;
    return td.done.includes(tr.units[unitIdx].lessons[lessonIdx - 1].id);
  }
  function rankOf(tid, u) {
    const td = trackData(u, tid); const tr = TRACKS[tid];
    const total = tr.units.reduce((s, un) => s + un.lessons.length, 0);
    const done = td.done.length, pct = total ? done / total : 0;
    return { rank: tr.ranks[Math.min(tr.ranks.length - 1, Math.floor(pct * 4))], pct, done, total };
  }

  /* ---------- XP / gems / level ---------- */
  function addXP(u, n, tid) {
    const before = levelOf(u.xp); u.xp += n;
    if (tid && u.tracks[tid]) u.tracks[tid].xp += n;
    const after = levelOf(u.xp);
    const lw = u.league.week === weekId() ? u.league : (u.league = { week: weekId(), xp: 0 });
    u.league.xp += n;
    missionProg(u, 'xp', n); missionProg(u, 'wxp', n);
    if (after > before) { save(); return { leveled: true, level: after }; }
    return { leveled: false };
  }
  const levelOf = xp => Math.floor(Math.sqrt(xp / 40)) + 1;
  const xpForLevel = lv => 40 * (lv - 1) * (lv - 1);
  function addGems(u, n) { u.gems += n; }

  /* ---------- missões ---------- */
  const DMISSIONS = [
    { id: 'l2', txt: 'Complete 2 lições', goal: 2, key: 'lesson', rew: 15 },
    { id: 'xp30', txt: 'Ganhe 30 de XP', goal: 30, key: 'xp', rew: 10 },
    { id: 'r5', txt: 'Acerte 8 perguntas na prática', goal: 8, key: 'correct', rew: 10 },
    { id: 'l1', txt: 'Complete 1 lição', goal: 1, key: 'lesson', rew: 8 }
  ];
  const WMISSIONS = [
    { id: 'wlesson', txt: 'Complete 8 lições nesta semana', goal: 8, key: 'wlesson', rew: 60 },
    { id: 'wxp', txt: 'Ganhe 200 de XP nesta semana', goal: 200, key: 'wxp', rew: 80 }
  ];
  function rollMissions(u) {
    const t = today(), w = weekId();
    if (u.missions.date !== t) {
      u.missions.date = t;
      u.missions.d = shuffle(DMISSIONS).slice(0, 3).map(m => ({ ...m, prog: 0, claimed: false }));
    }
    if (u.missions.week !== w) {
      u.missions.week = w;
      u.missions.w = WMISSIONS.map(m => ({ ...m, prog: 0, claimed: false }));
    }
  }
  function missionProg(u, key, n) {
    rollMissions(u);
    u.missions.d.concat(u.missions.w).forEach(m => { if (m.key === key && !m.claimed) m.prog = Math.min(m.goal, m.prog + n); });
  }

  /* ---------- conquistas ---------- */
  const ACHS = [
    { id: 'primeira', ic: '🏅', txt: 'Primeira lição', chk: u => u.lessonsDone >= 1 },
    { id: 'streak3', ic: '🔥', txt: '3 dias seguidos', chk: u => curStreak(u).count >= 3 },
    { id: 'streak7', ic: '⚡', txt: '7 dias seguidos', chk: u => curStreak(u).count >= 7 },
    { id: 'xp500', ic: '💎', txt: '500 XP', chk: u => u.xp >= 500 },
    { id: 'xp2000', ic: '👑', txt: '2000 XP', chk: u => u.xp >= 2000 },
    { id: 'hacker1', ic: '🛡️', txt: 'Primeira lição de Hacker', chk: u => trackData(u, 'hacker').done.length >= 1 },
    { id: 'ai1', ic: '🤖', txt: 'Primeira lição de IA', chk: u => trackData(u, 'ai').done.length >= 1 },
    { id: 'trade1', ic: '📈', txt: 'Primeira lição de Trade', chk: u => trackData(u, 'trade').done.length >= 1 },
    { id: 'invest1', ic: '🏦', txt: 'Primeira lição de Investimentos', chk: u => trackData(u, 'invest').done.length >= 1 },
    { id: 'ctf1', ic: '🚩', txt: 'Primeiro CTF resolvido', chk: u => Object.keys(u.ctf).length >= 1 },
    { id: 'duel', ic: '⚔️', txt: 'Vença um duelo', chk: u => u.duels.won >= 1 },
    { id: 'super', ic: '✨', txt: 'Ative o GOLD Super', chk: u => u.superActive },
    { id: 'trade10', ic: '💰', txt: '10 operações no simulador', chk: u => (u.trade.ops || 0) >= 10 },
    { id: 'cert', ic: '🎓', txt: 'Conclua uma trilha', chk: u => Object.values(TRACKS).some(tr => rankOf(tr.id, u).pct >= 1) }
  ];
  function checkAchs(u) {
    ACHS.forEach(a => { if (!u.ach.includes(a.id) && a.chk(u)) { u.ach.push(a.id); toast('Conquista: ' + a.txt + ' ' + a.ic); Snd.moeda(); } });
  }

  /* ---------- ligas ---------- */
  const TIERS = [{ n: 'Bronze', min: 0, ic: '🥉' }, { n: 'Prata', min: 100, ic: '🥈' }, { n: 'Ouro', min: 250, ic: '🥇' }, { n: 'Platina', min: 500, ic: '💠' }, { n: 'Diamante', min: 1000, ic: '💎' }];
  function leagueInfo(u) {
    const xp = u.league.week === weekId() ? u.league.xp : 0;
    let tier = TIERS[0]; TIERS.forEach(t => { if (xp >= t.min) tier = t; });
    return { xp, tier };
  }
  function leagueBots(u) {
    const w = weekId(); let seed = 0; for (const ch of w) seed = (seed * 31 + ch.charCodeAt(0)) | 0;
    const rnd = i => { const x = Math.sin(seed + i * 997) * 10000; return x - Math.floor(x); };
    const { tier } = leagueInfo(u);
    const base = tier.min;
    return BOTS.slice(0, 9).map((n, i) => ({ name: n, xp: Math.floor(base + rnd(i) * (base + 30 + i * 8)) }));
  }

  /* ---------- amigos simulados ---------- */
  const FRIENDS = [
    { name: 'AnaHack', emoji: '👩‍💻', track: 'hacker' }, { name: 'PixelTrader', emoji: '📈', track: 'trade' },
    { name: 'CryptoLina', emoji: '🔗', track: 'invest' }, { name: 'NeoBit', emoji: '🤖', track: 'ai' },
    { name: 'SofiaFIIs', emoji: '🏢', track: 'invest' }, { name: 'GoldenEye', emoji: '🦁', track: 'hacker' }
  ];

  /* ---------- amigos e presentes diários ---------- */
  function sendGift(fid) {
    const u = d(); if (!u) return false;
    const t = today();
    u.gifts = u.gifts || {};
    u.gifts[t] = u.gifts[t] || { sent: [], recv: [] };
    if (u.gifts[t].sent.includes(fid)) return false;
    u.gifts[t].sent.push(fid);
    addGems(u, 2);
    save();
    return true;
  }
  function claimGifts() {
    const u = d(); if (!u) return 0;
    const t = today();
    u.gifts = u.gifts || {};
    u.gifts[t] = u.gifts[t] || { sent: [], recv: [] };
    const pend = (u.friends || []).filter(f => !u.gifts[t].recv.includes(f));
    if (!pend.length) return 0;
    pend.forEach(f => u.gifts[t].recv.push(f));
    addGems(u, pend.length * 3);
    save();
    return pend.length;
  }
  function setPassword(oldP, newP) {
    if (!db.users || db.users[me()] !== hash(oldP)) return { err: 'Senha atual incorreta.' };
    if (!newP || newP.length < 4) return { err: 'Nova senha muito curta.' };
    db.users[me()] = hash(newP); save();
    return { ok: true };
  }

  return {
    db, save, d, me, register, login, logout, guest, upgradeGuest,
    tickLives, tickEnergy, tickStreak, curStreak, trackData, lessonUnlocked, rankOf, addXP, addGems, levelOf, xpForLevel,
    rollMissions, missionProg, checkAchs, leagueInfo, leagueBots, ACHS, TIERS, FRIENDS, today, weekId,
    recordLog, weekPracticed, sendGift, claimGifts, setPassword
  };
})();

/* ---------- helpers globais de UI ---------- */
let _toastT = null;
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(_toastT); _toastT = setTimeout(() => t.classList.remove('show'), 2600);
}
function particles(n = 40, cls = '') {
  const p = document.getElementById('particles');
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'pt ' + cls;
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = (1.2 + Math.random() * 1.6) + 's';
    s.style.animationDelay = (Math.random() * .4) + 's';
    s.style.width = s.style.height = (5 + Math.random() * 7) + 'px';
    p.appendChild(s); setTimeout(() => s.remove(), 3400);
  }
}
function dlg(html) {
  const o = document.getElementById('overlay');
  o.innerHTML = '<div class="dlg">' + html + '</div>'; o.classList.add('show');
  return o;
}
function closeDlg() { const o = document.getElementById('overlay'); o.classList.remove('show'); o.innerHTML = ''; }
function goldIc(kind) {
  const c = 'currentColor';
  const p = {
    xp: `<circle cx="12" cy="12" r="9" fill="none" stroke="${c}" stroke-width="2"/><path d="M12 7v10M9 10h6" stroke="${c}" stroke-width="2"/>`,
    gem: `<path d="M12 3l7 6-7 12-7-12z" fill="none" stroke="${c}" stroke-width="2"/>`,
    fire: `<path d="M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-7 1 2 3 2 3-4z" fill="none" stroke="${c}" stroke-width="2"/>`,
    battery: `<rect x="3" y="8" width="16" height="8" rx="2" fill="none" stroke="${c}" stroke-width="2"/><path d="M21 10v4" stroke="${c}" stroke-width="2"/><path d="M6 10.5v3M9 10.5v3M12 10.5v3" stroke="${c}" stroke-width="1.6"/>`,
    lion: `<circle cx="12" cy="12" r="8" fill="none" stroke="${c}" stroke-width="2"/><circle cx="9.5" cy="11" r="1" fill="${c}"/><circle cx="14.5" cy="11" r="1" fill="${c}"/><path d="M9.5 14q2.5 2 5 0" fill="none" stroke="${c}" stroke-width="1.6"/>`,
    book: `<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 19v2H6" fill="none" stroke="${c}" stroke-width="2"/>`,
    chest: `<rect x="4" y="8" width="16" height="10" rx="2" fill="none" stroke="${c}" stroke-width="2"/><path d="M4 10a8 8 0 0 1 16 0M12 12v3" fill="none" stroke="${c}" stroke-width="2"/>`,
    heart: `<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" fill="none" stroke="${c}" stroke-width="2"/>`,
    home: `<path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z" fill="none" stroke="${c}" stroke-width="2"/>`,
    trophy: `<path d="M7 4h10v5a5 5 0 0 1-10 0zM5 5H3a4 4 0 0 0 4 5M19 5h2a4 4 0 0 1-4 5M9 20h6M12 14v6" fill="none" stroke="${c}" stroke-width="2"/>`,
    shop: `<path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" fill="none" stroke="${c}" stroke-width="2"/>`,
    user: `<circle cx="12" cy="8" r="4" fill="none" stroke="${c}" stroke-width="2"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6" fill="none" stroke="${c}" stroke-width="2"/>`,
    more: `<circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/>`
  }[kind] || '';
  return `<svg viewBox="0 0 24 24">${p}</svg>`;
}
