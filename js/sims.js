/* GOLDLIST — simuladores: day trade, carteira e duelos */

/* ============ Simulador de Day Trade ============ */
const TradeSim = (() => {
  let iv = null, series = [], cur = null, candles = [];

  function seed(u) {
    if (!u.trade.seed) u.trade.seed = 40 + Math.random() * 30;
    if (!series.length) {
      let p = u.trade.seed;
      for (let i = 0; i < 40; i++) { p = walk(p); series.push(p); }
      candles = toCandles(series.slice(0, 36));
      series = series.slice(36);
    }
  }
  function walk(p) { return Math.max(5, p * (1 + (Math.random() - 0.5) * 0.012)); }
  function toCandles(arr) {
    const out = [];
    for (let i = 0; i + 3 < arr.length; i += 4) {
      const c = arr.slice(i, i + 4);
      out.push({ o: c[0], f: c[3], h: Math.max(...c), l: Math.min(...c) });
    }
    return out;
  }
  function tick() {
    const u = State.d(); if (!u) return;
    cur = walk(series[series.length - 1] ?? 50);
    series.push(cur); if (series.length > 4) { candles.push(toCandles(series.slice(0, 4))[0]); series = series.slice(4); }
    if (candles.length > 30) candles.shift();
    u.trade.last = cur;
    if (u.trade.pos) {
      const p = u.trade.pos;
      p.pnl = (cur - p.entry) * p.qty;
    }
    State.save();
    draw();
  }
  function draw() {
    const cv = document.getElementById('tradechart'); if (!cv) return;
    const ctx = cv.getContext('2d');
    const W = cv.width = cv.clientWidth * 2, H = cv.height = 360;
    ctx.scale(1, 1); ctx.fillStyle = '#0d0d0d'; ctx.fillRect(0, 0, W, H);
    if (!candles.length) return;
    const all = candles.flatMap(c => [c.h, c.l]);
    const min = Math.min(...all), max = Math.max(...all);
    const y = v => 20 + (H - 60) * (1 - (v - min) / ((max - min) || 1));
    const cw = (W - 40) / candles.length;
    candles.forEach((c, i) => {
      const x = 20 + cw * i + cw / 2;
      const up = c.f >= c.o;
      ctx.strokeStyle = ctx.fillStyle = up ? '#3fd463' : '#e05252';
      ctx.beginPath(); ctx.moveTo(x, y(c.h)); ctx.lineTo(x, y(c.l)); ctx.stroke();
      const top = y(Math.max(c.o, c.f)), bh = Math.max(Math.abs(y(c.o) - y(c.f)), 2);
      ctx.fillRect(x - cw * .3, top, cw * .6, bh);
    });
    const u = State.d();
    if (u.trade.pos) {
      const p = u.trade.pos;
      ctx.strokeStyle = '#D4AF37'; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(0, y(p.entry)); ctx.lineTo(W, y(p.entry)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#D4AF37'; ctx.font = '20px monospace';
      ctx.fillText('entrada ' + p.entry.toFixed(2), 10, y(p.entry) - 8);
    }
    ctx.fillStyle = '#F5D77A'; ctx.font = '28px monospace';
    ctx.fillText('R$ ' + (cur || 0).toFixed(2), 14, 34);
  }
  function start() {
    const u = State.d(); if (!u) return;
    seed(u); cur = u.trade.last || series[series.length - 1] || 50;
    if (u.trade.pos && u.trade.pos.pnl == null) u.trade.pos.pnl = 0;
    stop(); iv = setInterval(tick, 1100); tick();
  }
  function stop() { if (iv) clearInterval(iv); iv = null; }
  function buy(qty) {
    const u = State.d(); if (!u || u.trade.pos) return toast('Você já tem uma posição aberta.');
    const q = Math.max(1, Math.min(999, Math.round(qty)));
    if (cur * q > u.trade.bal) return toast('Saldo insuficiente.');
    u.trade.bal -= cur * q;
    u.trade.pos = { side: 'long', qty: q, entry: cur, pnl: 0 };
    u.trade.ops = (u.trade.ops || 0) + 1;
    State.checkAchs(u); State.save(); renderTradePanel();
  }
  function sell() {
    const u = State.d(); if (!u || !u.trade.pos) return;
    const p = u.trade.pos;
    u.trade.bal += cur * p.qty + p.pnl;
    u.trade.realized += p.pnl;
    u.trade.pos = null;
    toast((p.pnl >= 0 ? 'Lucro ' : 'Prejuízo ') + 'R$ ' + p.pnl.toFixed(2));
    State.save(); renderTradePanel();
  }
  function renderTradePanel() {
    const u = State.d(); if (!u) return;
    const box = document.getElementById('tradepanel'); if (!box) return;
    const p = u.trade.pos;
    box.innerHTML = `
      <div class="spread"><span class="dim">Saldo simulado</span><b class="gold">R$ ${u.trade.bal.toFixed(2)}</b></div>
      <div class="spread"><span class="dim">Resultado acumulado</span><b class="${u.trade.realized >= 0 ? 'up' : 'down'}">R$ ${u.trade.realized.toFixed(2)}</b></div>
      ${p ? `<div class="poscard" style="margin-top:10px">
        <div class="spread"><span>Posição: <b class="up">COMPRA ${p.qty}x</b> @ R$ ${p.entry.toFixed(2)}</span>
        <b class="${p.pnl >= 0 ? 'up' : 'down'}">${p.pnl >= 0 ? '+' : ''}${p.pnl.toFixed(2)}</b></div></div>
        <button class="btn danger" style="margin-top:10px" onclick="TradeSim.sell()">Fechar posição (vender)</button>`
      : `<div class="row" style="margin-top:10px">
          <input id="qty" class="field" style="margin:0" type="number" min="1" value="10">
          <button class="btn small" onclick="TradeSim.buy(+document.getElementById('qty').value)">Comprar</button>
        </div><p class="dim" style="margin-top:8px">Dinheiro 100% fictício. Simulação educacional — sem promessa de lucro.</p>`}`;
  }
  return { start, stop, buy, sell, renderTradePanel, get cur() { return cur; } };
})();

/* ============ Simulador de Carteira ============ */
const WalletSim = (() => {
  const ASSETS = [
    { s: 'TESOURO SELIC', p: 100, v: 0.0004, ic: '🏦' },
    { s: 'TESOURO IPCA+', p: 100, v: 0.0006, ic: '🛡️' },
    { s: 'ETF ÍNDICE AMPLO', p: 120, v: 0.004, ic: '📊' },
    { s: 'ETF S&P 500', p: 320, v: 0.005, ic: '🌎' },
    { s: 'FII GALPÕES', p: 160, v: 0.002, ic: '🏭' },
    { s: 'ACAO AZUL', p: 38, v: 0.006, ic: '🔵' },
    { s: 'CRIPTO MOEDA A', p: 350, v: 0.015, ic: '🔗' }
  ];
  let iv = null;
  function prices() { const u = State.d(); ASSETS.forEach(a => { u.wallet[a.s] = u.wallet[a.s] || a.p; }); }
  function tick() {
    const u = State.d(); if (!u) return;
    prices();
    ASSETS.forEach(a => { a.p = Math.max(1, a.p * (1 + (Math.random() - 0.485) * a.v * 3)); u.wallet[a.s] = a.p; });
    State.save(); render();
  }
  function total(u) {
    let t = u.wallet.cash;
    Object.entries(u.wallet.positions || {}).forEach(([s, q]) => { if (q > 0) t += q * (ASSETS.find(a => a.s === s)?.p || 0); });
    return t;
  }
  function trade(sym, qty, isBuy) {
    const u = State.d(); prices();
    const a = ASSETS.find(x => x.s === sym); if (!a) return;
    qty = Math.max(1, Math.round(qty || 1));
    u.wallet.positions = u.wallet.positions || {};
    const held = u.wallet.positions[sym] || 0;
    if (isBuy) {
      if (a.p * qty > u.wallet.cash) return toast('Saldo fictício insuficiente.');
      u.wallet.cash -= a.p * qty; u.wallet.positions[sym] = held + qty;
    } else {
      if (held < qty) return toast('Você não tem essa quantidade.');
      u.wallet.cash += a.p * qty; u.wallet.positions[sym] = held - qty;
    }
    Snd.moeda(); State.save(); render();
  }
  function render() {
    const box = document.getElementById('walletbox'); if (!box) return;
    const u = State.d(); prices();
    box.innerHTML = `
      <div class="card" style="margin-bottom:12px">
        <div class="spread"><span class="dim">Patrimônio total (fictício)</span>
        <b class="price-big">R$ ${total(u).toFixed(2)}</b></div>
        <div class="spread" style="margin-top:4px"><span class="dim">Caixa</span><b class="gold">R$ ${u.wallet.cash.toFixed(2)}</b></div>
      </div>
      ${ASSETS.map(a => {
        const q = u.wallet.positions[a.s] || 0;
        return `<div class="shopitem"><div class="ic">${a.ic}</div>
          <div style="flex:1"><b>${a.s}</b><br><span class="dim">R$ ${a.p.toFixed(2)} ${q ? '· você tem ' + q : ''}</span></div>
          <div class="row">
            <input type="number" min="1" value="1" id="q_${a.s.replace(/\W/g, '')}" class="field" style="width:64px;padding:8px;margin:0">
            <button class="btn small" onclick="WalletSim.trade('${a.s}',+document.getElementById('q_${a.s.replace(/\W/g, '')}').value,true)">Comprar</button>
            ${q ? `<button class="btn small ghost" onclick="WalletSim.trade('${a.s}',+document.getElementById('q_${a.s.replace(/\W/g, '')}').value,false)">Vender</button>` : ''}
          </div></div>`;
      }).join('')}
      <div class="disclaimer">💰 <b>Simulação com dinheiro fictício.</b> Educacional — não é recomendação de investimento nem promessa de lucro.</div>`;
  }
  function start() { stop(); iv = setInterval(tick, 1600); render(); }
  function stop() { if (iv) clearInterval(iv); iv = null; }
  return { start, stop, trade, render, ASSETS };
})();

/* ============ Duelos de quiz ============ */
const Duel = (() => {
  let S = null, botIv = null;
  function start(friend) {
    const pool = [];
    Object.keys(TRACKS).forEach(tid => TRACKS[tid].units.forEach(un => un.lessons.forEach(l => l.ex.forEach(ex => { if (ex.t === 'mc' || ex.t === 'tf') pool.push(ex); }))));
    const qs = shuffle(pool).slice(0, 5);
    S = { friend, qs, i: 0, me: 0, bot: 0, answered: false };
    renderQ();
  }
  function renderQ() {
    const q = S.qs[S.i];
    const opts = q.t === 'tf' ? ['Verdadeiro', 'Falso'] : q.opts;
    dlg(`<h2>⚔️ Duelo vs ${S.friend.name}</h2>
      <div class="row" style="justify-content:center;gap:18px;margin:8px 0"><span>Você: <b class="gold">${S.me}</b></span><span class="dim">vs</span><span>${S.friend.name}: <b>${S.bot}</b></span></div>
      <p class="muted">Pergunta ${S.i + 1}/5</p>
      <div class="qcard"><div class="q">${esc(q.q)}</div></div>
      <div id="duelopts">${opts.map((o, i) => `<button class="opt" onclick="Duel.answer(this,${i})">${esc(o)}</button>`).join('')}</div>`);
    const correct = q.t === 'tf' ? (q.a ? 0 : 1) : q.a;
    botIv = setTimeout(() => { if (!S.answered) { S.answered = true; const ok = Math.random() < .65; if (ok) S.bot++; proceed(); } }, 3000 + Math.random() * 2000);
    S._correct = correct;
  }
  function answer(btn, i) {
    if (S.answered) return; S.answered = true;
    clearTimeout(botIv);
    document.querySelectorAll('#duelopts .opt').forEach(b => b.classList.remove('sel'));
    btn.classList.add('sel');
    if (i === S._correct) S.me++;
    setTimeout(proceed, 700);
  }
  function proceed() {
    S.i++;
    if (S.i >= S.qs.length) return end();
    renderQ();
  }
  function end() {
    const u = State.d();
    const won = S.me > S.bot;
    if (won) { u.duels.won++; State.addXP(u, 15); toast('Vitória no duelo! +15 XP'); }
    else if (S.me === S.bot) toast('Empate!');
    else { u.duels.lost++; toast('Derrota no duelo — treine mais!'); }
    State.checkAchs(u); State.save();
    dlg(`<div style="width:90px;margin:0 auto">${lionSVG({ expr: won ? 'comemorando' : 'bravo', mode: u.superActive ? 'super' : 'gold' })}</div>
      <h2>${won ? 'Vitória!' : S.me === S.bot ? 'Empate!' : 'Derrota...'}</h2>
      <p class="muted">Você ${S.me} × ${S.bot} ${S.friend.name}</p>
      ${won ? '<p class="pill">+15 XP</p>' : ''}
      <button class="btn" style="margin-top:14px" onclick="closeDlg()">Fechar</button>`);
    if (won) particles(30);
  }
  return { start, answer };
})();
