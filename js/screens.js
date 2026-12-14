/* GOLDLIST — telas, navegação e integração de tudo */

const App = (() => {
  let cur = 'splash';
  let _result = null;

  const isGuest = u => /^Visitante/.test(u.name || '');

  /* ---------- barra de status ---------- */
  function topbar() {
    const u = State.d();
    const st = State.curStreak(u);
    const ctr = TRACKS[u.curCourse] || TRACKS.hacker;
    return `<div class="topbar">
      <div class="row">
        <button class="stat avatar-btn" onclick="App.profilePrompt()" aria-label="Perfil">
          ${isGuest(u) ? '<span class="plus">+</span>' : lionSVG({ mode: u.superActive ? 'super' : 'gold', outfit: u.outfit })}
        </button>
        <button class="stat course-btn" onclick="App.coursePanel()" aria-label="Trocar de curso">
          <span class="cicon">${ctr.icon}</span>
        </button>
        <button class="stat flame-btn" onclick="go('streak')" aria-label="Ofensiva">${goldIc('fire')}${st.count}</button>
        <button class="stat battery" onclick="App.energyInfo()" aria-label="Energia">${goldIc('battery')}${u.superActive ? '∞' : (u.energy != null ? u.energy : 25)}</button>
        <div class="stat">${goldIc('gem')}${u.gems}</div>
      </div>
      <span class="pill" style="cursor:pointer" onclick="go('leagues')">${State.leagueInfo(u).tier.ic}</span>
    </div>
    ${isGuest(u) ? `<div class="banner">
      <div class="mascot" style="width:52px">${lionSVG({ expr: 'orgulhoso', mode: 'gold' })}</div>
      <div style="flex:1"><b>Crie um perfil pra salvar o seu progresso!</b></div>
      <button class="btn small" onclick="App.profilePrompt()">COMEÇAR</button>
    </div>` : ''}`;
  }

  function energyInfo() {
    const u = State.d();
    dlg(`<div style="width:80px;margin:0 auto">${lionSVG({ expr: u.superActive ? 'bravo' : 'serio', mode: u.superActive ? 'super' : 'gold' })}</div>
      <h2>🔋 Energia</h2>
      <p class="muted">Cada lição e cada erro gasta 1 de energia. Ela recarrega sozinha: <b>+1 a cada 10 minutos</b>, até 25.</p>
      <div class="card2" style="margin:10px 0;text-align:left">
        <div class="spread"><span>Recarga completa agora</span><b class="gold">💎 80</b></div>
        <div class="spread" style="margin-top:6px"><span>Energia ilimitada</span><b class="gold">GOLD Super ⚡</b></div>
      </div>
      <button class="btn" onclick="closeDlg();go('shop')">Recarregar com gemas</button>
      <button class="btn ghost" style="margin-top:8px" onclick="closeDlg();go('plans')">Assinar o Super</button>`);
  }

  function profilePrompt() {
    const u = State.d();
    if (!isGuest(u)) return editProfile();
    dlg(`<div style="width:80px;margin:0 auto">${lionSVG({ expr: 'orgulhoso', mode: 'gold' })}</div>
      <h2 style="margin-top:8px">Criar perfil</h2>
      <p class="muted">Salve seu progresso atual (${u.xp} XP, ${u.lessonsDone} lições) e continue em qualquer dispositivo.</p>
      <div class="row" style="gap:8px;margin-top:10px">
        <button class="btn small ghost" style="flex:1" onclick="App.socialSignup('Google')">🔵 Google</button>
        <button class="btn small ghost" style="flex:1" onclick="App.socialSignup('Apple')"> Apple</button>
      </div>
      <div class="row" style="align-items:center;gap:10px;margin:10px 0"><hr class="sep" style="flex:1;margin:0"><span class="dim">ou use e-mail</span><hr class="sep" style="flex:1;margin:0"></div>
      <input class="field" id="up-name" placeholder="Nome de usuário">
      <input class="field" id="up-email" type="email" placeholder="E-mail">
      <input class="field" id="up-pass" type="password" placeholder="Senha">
      <div class="err" id="up-err"></div>
      <button class="btn" onclick="App.upgradeGo()">Criar com e-mail</button>
      <button class="btn ghost" style="margin-top:8px" onclick="closeDlg()">Depois</button>`);
  }
  function socialSignup(provider) {
    const name = provider.replace(/\W/g, '') + 'User' + Math.floor(Math.random() * 9000 + 1000);
    const r = State.upgradeGuest(name, 'oauth-' + Math.random().toString(36).slice(2));
    if (r.err) { toast(r.err); return; }
    closeDlg();
    toast('Perfil criado com ' + provider + '! Progresso salvo. 🦁');
    go('home');
  }
  function editProfile() {
    const u = State.d();
    const st = State.curStreak(u);
    dlg(`<div style="width:90px;margin:0 auto" class="${u.superActive ? '' : ''}">${lionSVG({ expr: 'orgulhoso', mode: u.superActive ? 'super' : 'gold', outfit: u.outfit })}</div>
      <h2 style="margin-top:8px">${esc(u.name)}</h2>
      <div class="row" style="justify-content:center;gap:10px;margin:6px 0">
        <span class="pill">${goldIc('xp')} ${u.xp} XP</span>
        <span class="pill">🔥 ${st.count} dias</span>
        <span class="pill">${goldIc('gem')} ${u.gems}</span>
      </div>
      <p class="dim">Editando perfil · ${u.lessonsDone} nós concluídos</p>
      <div class="row" style="gap:8px;margin-top:10px">
        <button class="btn small ghost" style="flex:1" onclick="closeDlg();go('profile')">Perfil completo</button>
        <button class="btn small ghost" style="flex:1" onclick="App.changePass()">Trocar senha</button>
      </div>
      ${u.outfits && u.outfits.length ? `<div class="card2" style="margin-top:10px;text-align:left"><b style="font-size:13px">Acessórios do leão</b>
        <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
          <button class="btn small ${u.outfit ? 'ghost' : ''}" onclick="App.setOutfit(null)">Nenhum</button>
          ${u.outfits.map(o => `<button class="btn small ${u.outfit === o ? '' : 'ghost'}" onclick="App.setOutfit('${o}')">${o === 'coroa' ? '👑 Coroa' : '🕶️ Óculos'}</button>`).join('')}
        </div></div>` : ''}
      <button class="btn" style="margin-top:12px" onclick="closeDlg()">Fechar</button>`);
  }
  function setOutfit(o) { const u = State.d(); u.outfit = o; State.save(); closeDlg(); editProfile(); go('home'); }
  function changePass() {
    dlg(`<h2>Trocar senha</h2>
      <input class="field" id="cp-old" type="password" placeholder="Senha atual">
      <input class="field" id="cp-new" type="password" placeholder="Nova senha">
      <div class="err" id="cp-err"></div>
      <button class="btn" onclick="App.changePassGo()">Salvar</button>
      <button class="btn ghost" style="margin-top:8px" onclick="closeDlg()">Cancelar</button>`);
  }
  function changePassGo() {
    const r = State.setPassword(document.getElementById('cp-old').value, document.getElementById('cp-new').value);
    if (r.err) { document.getElementById('cp-err').textContent = r.err; return; }
    closeDlg(); toast('Senha alterada!');
  }
  function upgradeGo() {
    const r = State.upgradeGuest(document.getElementById('up-name').value, document.getElementById('up-pass').value);
    if (r.err) { document.getElementById('up-err').textContent = r.err; return; }
    closeDlg(); toast('Perfil criado! Progresso salvo. 🦁'); go('home');
  }

  /* ---------- painel de cursos ---------- */
  function coursePanel() {
    const u = State.d();
    const enrolled = Object.values(TRACKS).filter(tr => (u.courses || []).includes(tr.id));
    const novos = Object.values(TRACKS).filter(tr => !(u.courses || []).includes(tr.id));
    dlg(`<h2>Meus cursos</h2>
      ${enrolled.map(tr => `<button class="onb-card ${tr.id === u.curCourse ? 'sel' : ''}" style="width:100%;text-align:left;margin-bottom:8px" onclick="App.switchCourse('${tr.id}')">
        <span class="ic">${tr.icon}</span><span><b>${tr.name}</b><br><small class="dim">${State.rankOf(tr.id, u).done} lições · ${u.tracks[tr.id] ? u.tracks[tr.id].xp || 0 : 0} XP no curso</small></span>
        ${tr.id === u.curCourse ? '<span class="pill">atual</span>' : ''}</button>`).join('')}
      <button class="onb-card" style="width:100%;text-align:left;margin:8px 0" onclick="App.addCourse()"><span class="ic">➕</span><span><b>+ Curso</b><br><small class="dim">adicionar um curso à sua conta</small></span></button>
      <h3 style="margin-top:10px">Novos cursos</h3>
      ${novos.length ? novos.map(tr => `<button class="onb-card" style="width:100%;text-align:left;margin-bottom:8px" onclick="App.switchCourse('${tr.id}')"><span class="ic">${tr.icon}</span><span><b>${tr.name}</b><br><small class="dim">${tr.tag}</small></span></button>`).join('')
      : '<p class="dim">Você já tem todos os cursos disponíveis. Mais vêm em breve! 👀</p>'}
      <button class="btn ghost" style="margin-top:8px" onclick="closeDlg()">Fechar</button>`);
  }
  function switchCourse(tid) {
    const u = State.d();
    if (!(u.courses || []).includes(tid)) u.courses = [...(u.courses || []), tid];
    u.curCourse = tid;
    State.save(); closeDlg(); go('home');
    toast('Curso alterado: ' + TRACKS[tid].name);
  }
  function addCourse() { closeDlg(); coursePanelAdd(); }
  function coursePanelAdd() {
    const u = State.d();
    const novos = Object.values(TRACKS).filter(tr => !(u.courses || []).includes(tr.id));
    dlg(`<h2>Adicionar curso</h2>
      ${novos.length ? novos.map(tr => `<button class="onb-card" style="width:100%;text-align:left;margin-bottom:8px" onclick="App.switchCourse('${tr.id}')"><span class="ic">${tr.icon}</span><span><b>${tr.name}</b><br><small class="dim">${tr.tag}</small></span></button>`).join('')
      : '<p class="dim">Todos os cursos disponíveis já estão na sua conta. Novos cursos chegam em breve!</p>'}
      <button class="btn ghost" style="margin-top:8px" onclick="closeDlg();App.coursePanel()">Voltar</button>`);
  }

  /* ---------- tela inicial: trilha do curso atual ---------- */
  function home() {
    const u = State.d();
    State.rollMissions(u); State.tickStreak(u); State.tickEnergy(u); State.checkAchs(u); State.save();
    return topbar() + trail(u.curCourse, true);
  }

  function trail(tid, isHome) {
    const u = State.d(); const tr = TRACKS[tid]; const td = State.trackData(u, tid);
    const r = State.rankOf(tid, u);
    const nodeIcon = l => l.type === 'practice' ? '🏋️' : l.type === 'review' ? tr.icon : l.type === 'chest' ? '🧰' : l.type === 'final' ? '🏆' : '⭐';
    const practicedToday = (u.log[State.today()] || {}).n > 0;
    let curFound = false;
    let path = '';
    tr.units.forEach((un, ui) => {
      const sectionDone = un.lessons.every(l => td.done.includes(l.id));
      const sectionStarted = un.lessons.some(l => td.done.includes(l.id));
      const canJump = !sectionDone && !sectionStarted && ui > 0;
      path += `<div class="unit-head gold-head" onclick="App.unitGuide('${tid}',${ui})">
        <div class="lv">✨ SEÇÃO ${ui + 1}, UNIDADE 1</div><h3>${un.title}</h3>
        <span class="dim">toque para ver o guia da unidade</span></div>`;
      if (canJump) {
        path += `<div class="jump-bubble"><span>Pular pra cá?</span>
          <button class="round" onclick="Lesson.startJumpTest('${tid}',${ui})" aria-label="Teste para pular unidade">⏩</button></div>`;
      }
      un.lessons.forEach((l, li) => {
        if (un.dividers && un.dividers[li]) path += `<div class="subdivider">${un.dividers[li]}</div>`;
        const done = td.done.includes(l.id);
        const unlocked = State.lessonUnlocked(tid, ui, li, td);
        const isCur = !done && unlocked && !curFound;
        if (isCur) curFound = true;
        const cls = done ? 'done' : isCur ? 'avail cur' : 'locked';
        const click = unlocked ? `Lesson.startLesson('${tid}',${ui},${li})` : `App.lockedMsg()`;
        path += `<div class="node ${cls}" id="${isCur ? 'cur-node' : ''}" onclick="${click}">
          ${done ? '<span class="coroa">👑</span>' : ''}
          ${isCur ? `<span class="node-gold">${lionSVG({ expr: 'orgulhoso', mode: u.superActive ? 'super' : 'gold' })}</span>` : ''}
          <span class="nico">${nodeIcon(l)}</span><span class="nlabel">${l.title}</span></div>`;
      });
    });
    const side = `
      <button class="sidecard event clickable" onclick="App.eventDetails()"><b>⚡ 7 dias</b><span>Evento do Leão Dourado — veja as recompensas</span></button>
      <button class="sidecard week clickable" onclick="go('streak')"><b>🎯 ${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][new Date().getDay()]}</b><span>Meta do dia — abra o calendário da ofensiva</span></button>`;
    const sleeping = td.done.length === 0;
    return `
      <div class="course-head">
        <div class="row">
          ${isHome ? `<button class="stat course-btn big" onclick="App.coursePanel()"><span class="cicon">${tr.icon}</span></button>` : `<button class="back" onclick="go('home')">‹</button>`}
          <div><div class="dim">${tr.name} · Nível ${tr.levels[td.level] || 'Iniciante'}</div>
          <h2>${tr.icon} ${tr.name}</h2>
          <span class="dim">Patente: <b class="gold">${r.rank}</b> · ${r.done}/${r.total} nós · ${td.xp || 0} XP no curso</span></div>
        </div>
      </div>
      <button class="widget-card ${practicedToday ? 'done' : td.done.length ? 'risk' : ''}" onclick="go('streak')">
        <span class="w-flame">🔥 <b>${State.curStreak(u).count}</b><br><small>${practicedToday ? 'praticado hoje' : 'ofensiva em risco!'}</small></span>
        <div class="w-lion">${lionSVG({ expr: practicedToday ? (State.curStreak(u).count >= 7 ? 'comemorando' : 'orgulhoso') : 'bravo', mode: u.superActive ? 'super' : 'gold', outfit: practicedToday && State.curStreak(u).count >= 7 ? u.outfit : u.outfit })}</div>
        <span class="w-msg">${practicedToday ? (State.curStreak(u).count >= 7 ? 'Ofensiva em chamas! ✦' : 'Até a próxima!') : 'Pratique pra salvar a ofensiva!'}</span>
      </button>
      <div class="trailwrap">
        <div class="char-side ${sleeping ? 'sleeping' : ''}"><div class="mascot">${lionSVG({ expr: sleeping ? 'serio' : 'orgulhoso', mode: u.superActive ? 'super' : 'gold', variant: tr.char, item: !sleeping, outfit: u.outfit })}</div>${sleeping ? '<span class="zzz">z z Z</span>' : ''}</div>
        <div class="path">${path}</div>
      </div>
      <div class="sidecards">${side}</div>
      <div class="row" style="gap:10px;flex-wrap:wrap">
        <button class="btn ghost" onclick="Lesson.startPractice()">🎯 Prática</button>
        <button class="btn ghost" onclick="go('ctf','${tid}')">🚩 CTF</button>
        ${tid === 'hacker' ? `<button class="btn ghost" onclick="go('terminal')">💻 Terminal</button>` : ''}
        ${r.pct >= 1 ? `<button class="btn ghost" onclick="go('cert','${tid}')">🎓 Certificado</button>` : ''}
        <button class="btn ghost" onclick="Lesson.startPlacement('${tid}')">📋 Teste de nível</button>
      </div>
      <button id="toTop" class="totop hidden" onclick="App.toCurrent()" aria-label="Voltar ao ponto atual">↑</button>
      <div class="disclaimer">🛡️ Conteúdo de <b>hacking ético</b>: apenas em ambientes autorizados e laboratórios. 📈 Trade e investimentos: educacional e simulado, sem promessa de lucro.</div>`;
  }

  function unitGuide(tid, ui) {
    const u = State.d(); const tr = TRACKS[tid]; const un = tr.units[ui]; const td = State.trackData(u, tid);
    dlg(`<div class="spread"><h2>Guia da unidade</h2><span class="pill">${tr.levels[un.level]}</span></div>
      <h3 class="gold" style="margin:6px 0">${un.title}</h3>
      <p class="muted">${un.desc}</p>
      <div style="text-align:left;margin-top:10px">
      ${un.lessons.map((l, li) => {
      const done = td.done.includes(l.id);
      const ic = l.type === 'practice' ? '🏋️' : l.type === 'review' ? tr.icon : l.type === 'chest' ? '🧰' : l.type === 'final' ? '🏆' : '⭐';
      return `<div class="mission"><span>${ic}</span><div style="flex:1"><b style="font-size:13px">${l.title}</b><br><span class="dim">${l.type === 'chest' ? 'Recompensa: gemas e XP' : l.ex.length + ' exercícios · +' + l.xp + ' XP'}</span></div><span>${done ? '✅' : '◻️'}</span></div>`;
    }).join('')}
      </div>
      <button class="btn" style="margin-top:12px" onclick="closeDlg()">Fechar guia</button>`);
  }

  function eventDetails() {
    dlg(`<div class="spread"><h2>⚡ Evento do Leão Dourado</h2><span class="pill">7 dias</span></div>
      <div style="width:100px;margin:10px auto">${lionSVG({ expr: 'comemorando', mode: State.d().superActive ? 'super' : 'gold' })}</div>
      <p class="muted">Pratique todos os dias do evento e acumule recompensas:</p>
      <div style="text-align:left">
        <div class="mission"><span>☀️</span><b style="flex:1;font-size:13px">3 dias praticados</b><span class="gold">+20 💎</span></div>
        <div class="mission"><span>🌤️</span><b style="flex:1;font-size:13px">5 dias praticados</b><span class="gold">+50 💎</span></div>
        <div class="mission"><span>🏆</span><b style="flex:1;font-size:13px">7 dias praticados</b><span class="gold">Escudo + Coroa do Leão</span></div>
      </div>
      <p class="dim" style="margin-top:8px">Seu progresso no evento: ${State.weekPracticed(State.d())} dia(s) nesta semana.</p>
      <button class="btn" style="margin-top:10px" onclick="closeDlg();go('home')">Participar!</button>`);
  }

  function toCurrent() {
    const el = document.getElementById('cur-node');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function lockedMsg() { toast('Complete o nó anterior para desbloquear!'); Snd.erro(); }

  function track(tid) { const u = State.d(); State.tickEnergy(u); return topbar() + trail(tid, false); }

  /* ---------- resultado da lição ---------- */
  function result() {
    const R = App._result;
    if (!R) return home();
    const u = State.d();
    return `<div class="result">
      <div class="mascot big wiggle">${lionSVG({ expr: 'comemorando', mode: u.superActive ? 'super' : 'gold' })}</div>
      <h1 class="result-title">${R.title}</h1>
      <p class="muted">${R.phrase}</p>
      <div class="row" style="justify-content:center;gap:14px;margin:18px 0">
        <div class="result-card"><span class="ic">⚡</span><b>${R.xp}</b><small>TOTAL DE XP</small></div>
        <div class="result-card"><span class="ic">🎮</span><b>${R.matches}</b><small>PARTIDAS</small></div>
      </div>
      <button class="btn" onclick="App.claimResult()">RECEBER XP</button>
    </div>`;
  }
  function claimResult() {
    const R = App._result; if (!R) return go('home');
    const u = State.d();
    const lvlRes = State.addXP(u, R.xp, R.tid);
    State.addGems(u, R.gems);
    State.missionProg(u, 'xp', R.xp);
    const td = State.trackData(u, R.tid);
    const r = State.rankOf(R.tid, u);
    if (r.pct >= 1 && !td.cert) { td.cert = true; toast('🎓 Trilha concluída! Certificado liberado.'); }
    State.checkAchs(u);
    particles(60); Snd.moeda();
    if (lvlRes.leveled) { Snd.levelup(); toast('⭐ Nível ' + lvlRes.level + ' alcançado! O Gold ruge de orgulho!'); }
    App._result = null;
    State.save();
    if (R.onbFlow) return Ob.afterPlacement();
    go('track', R.tid);
  }

  /* ---------- terminal / ctf / sims / social (inalterados no essencial) ---------- */
  function terminal() {
    return topbar() + `
      <h2 class="title-lg">💻 Laboratório de Terminal</h2>
      <p class="muted" style="margin-bottom:10px">Ambiente 100% simulado e seguro. Experimente: <code>help</code>, <code>ls</code>, <code>nmap alvo.local</code>, <code>ping alvo.local</code>, <code>flag</code></p>
      <div class="term" id="termbox"></div>
      <div class="disclaimer">🛡️ Nenhum sistema real é acessado. Prática de hacking ético apenas em ambientes autorizados.</div>`;
  }
  function terminalInit() { Terminal.create(document.getElementById('termbox')); }

  function ctf(tid) {
    const u = State.d(); const tr = TRACKS[tid];
    const score = tr.ctf.filter(c => u.ctf[c.id]).reduce((s, c) => s + c.pts, 0);
    return topbar() + `
      <div class="spread"><button class="back" onclick="go('track','${tid}')">‹</button><h2>🚩 CTF — ${tr.name}</h2></div>
      <p class="pill">Pontuação: <b>${score}</b> pts</p>
      ${tr.ctf.map(c => {
      const solved = u.ctf[c.id];
      return `<div class="card2" style="margin-top:10px">
          <div class="spread"><b>${solved ? '✅' : '🔒'} ${c.name}</b><span class="gold">${c.pts} pts</span></div>
          <p class="muted" style="font-size:14px;margin:6px 0">${c.desc}</p>
          ${solved ? '<span class="pill">Resolvido 🎉</span>'
          : `<div class="row"><input class="field" id="fl_${c.id}" placeholder="flag{...}" style="margin:0">
             <button class="btn small" onclick="App.submitFlag('${tid}','${c.id}')">Enviar</button></div>
             <details style="margin-top:6px"><summary class="dim">Dica</summary><p class="dim">${c.hint}</p></details>`}
        </div>`;
    }).join('')}
      <p class="dim" style="margin-top:12px">CTF = Capture The Flag: desafios de segurança para treinar técnica. Aqui, tudo simulado.</p>`;
  }
  function submitFlag(tid, cid) {
    const u = State.d(); const c = TRACKS[tid].ctf.find(x => x.id === cid);
    const v = (document.getElementById('fl_' + cid).value || '').trim();
    if (v.toLowerCase() === c.a.toLowerCase()) {
      u.ctf[cid] = true; State.addXP(u, Math.round(c.pts / 10), tid); State.addGems(u, 5);
      State.missionProg(u, 'xp', Math.round(c.pts / 10));
      State.checkAchs(u); State.save(); Snd.levelup(); particles(40);
      dlg(`<div style="width:90px;margin:0 auto">${lionSVG({ expr: 'comemorando', mode: u.superActive ? 'super' : 'gold' })}</div>
        <h2>Flag capturada! 🚩</h2><p class="muted">${c.name} — +${c.pts} pontos, +5 💎, +${Math.round(c.pts / 10)} XP</p>
        <button class="btn" style="margin-top:12px" onclick="closeDlg();go('ctf','${tid}')">Continuar</button>`);
    } else { toast('Flag incorreta. Tente a dica!'); Snd.erro(); }
  }

  function trade() {
    const u = State.d();
    const bots = ['MegaTrader: R$ 1.842', 'GoldenEye: R$ 1.204', 'PixelTrader: R$ 869', 'Você: R$ ' + u.trade.realized.toFixed(0)];
    return topbar() + `
      <h2 class="title-lg">📈 Simulador de Day Trade</h2>
      <p class="muted" style="margin-bottom:8px">Preços simulados em tempo real. Pratique leitura, entrada e saída.</p>
      <div class="tradescreen"><canvas id="tradechart"></canvas></div>
      <div class="card" style="margin-top:12px" id="tradepanel"></div>
      <div class="card2" style="margin-top:12px"><b>🏆 Ranking do simulador (semana)</b>
        ${bots.map((b, i) => `<div class="rankrow ${b.startsWith('Você') ? 'me' : ''}"><span class="pos">${i + 1}º</span><span>${esc(b)}</span></div>`).join('')}
      </div>
      <div class="disclaimer">💰 <b>Dinheiro 100% fictício.</b> Educacional, sem promessa de lucro. Trade real envolve risco de perda.</div>`;
  }
  function tradeInit() { TradeSim.start(); TradeSim.renderTradePanel(); }

  function wallet() {
    return topbar() + `
      <h2 class="title-lg">🏦 Simulador de Carteira</h2>
      <p class="muted" style="margin-bottom:8px">Monte e acompanhe uma carteira fictícia com preços oscilando.</p>
      <div id="walletbox"></div>`;
  }
  function walletInit() { WalletSim.start(); }

  function social() {
    const u = State.d();
    const ctfBots = [['NeoBit', 1200], ['AnaHack', 950], ['GoldenEye', 800], ['LeoDourado', 620], ['MissCall', 400]];
    const myCtf = Object.values(TRACKS).reduce((s, tr) => s + tr.ctf.filter(c => u.ctf[c.id]).reduce((a, c) => a + c.pts, 0), 0);
    const ctfRank = [...ctfBots, ['Você (' + u.name + ')', myCtf]].sort((a, b) => b[1] - a[1]);
    const tradeBots = [['MegaTrader', 1842], ['PixelTrader', 869], ['Vega_AI', 730], ['Você (' + u.name + ')', Math.round(u.trade.realized)]].sort((a, b) => b[1] - a[1]);
    return topbar() + `
      <h2 class="title-lg">🤝 Social</h2>
      <div class="row" style="margin:10px 0"><span class="pill">⚔️ Duelos: ${u.duels.won}V / ${u.duels.lost}D</span></div>
      <h3>Amigos</h3>
      ${State.FRIENDS.map(f => `<div class="friendrow">
        <div class="avatar-s">${f.emoji}</div>
        <div style="flex:1"><b>${f.name}</b><br><span class="dim">joga ${TRACKS[f.track].name}</span></div>
        <button class="btn small" onclick="Duel.start(State.FRIENDS.find(x=>x.name==='${f.name}'))">Duelar</button>
      </div>`).join('')}
      <h3 style="margin-top:16px">🏆 Ranking global CTF</h3>
      ${ctfRank.map((r, i) => `<div class="rankrow ${r[0].startsWith('Você') ? 'me' : ''}"><span class="pos">${i + 1}º</span><span style="flex:1">${esc(r[0])}</span><b class="gold">${r[1]}</b></div>`).join('')}
      <h3 style="margin-top:16px">📈 Ranking do simulador de trade</h3>
      ${tradeBots.map((r, i) => `<div class="rankrow ${r[0].startsWith('Você') ? 'me' : ''}"><span class="pos">${i + 1}º</span><span style="flex:1">${esc(r[0])}</span><b class="gold">R$ ${r[1]}</b></div>`).join('')}
      <h3 style="margin-top:16px">👥 Grupos de estudo</h3>
      ${['Segurança Ofensiva BR', 'Python & IA', 'Traders de Garagem', 'Renda Fixa e Café'].map(g => {
      const joined = (u.groups || []).includes(g);
      return `<div class="mission"><span>💬</span><b style="flex:1;font-size:14px">${g}</b>
          <button class="btn small ${joined ? 'ghost' : ''}" onclick="App.toggleGroup('${g}')">${joined ? 'Sair' : 'Participar'}</button></div>`;
    }).join('')}`;
  }
  function toggleGroup(g) {
    const u = State.d(); u.groups = u.groups || [];
    if (u.groups.includes(g)) u.groups = u.groups.filter(x => x !== g); else { u.groups.push(g); toast('Você entrou no grupo!'); }
    State.save(); go('social');
  }

  /* ---------- personagens ---------- */
  function chars() {
    const u = State.d();
    const list = [
      { name: 'GOLD', desc: 'O leão dourado — seu companheiro padrão.', mode: u.superActive ? 'super' : 'gold', variant: '', expr: 'serio' },
      { name: 'Gold Hacker', desc: 'De capuz e terminal: mentora da trilha Hacker Chapéu Branco.', mode: u.superActive ? 'super' : 'gold', variant: 'hacker', expr: 'serio' },
      { name: 'Gold Cientista', desc: 'Óculos na mão e código na cabeça — trilha de IA.', mode: u.superActive ? 'super' : 'gold', variant: 'ai', expr: 'orgulhoso' },
      { name: 'Gold Trader', desc: 'Gravata dourada e sangue frio — trilha de Day Trade.', mode: u.superActive ? 'super' : 'gold', variant: 'trade', expr: 'serio' },
      { name: 'Gold Investidor', desc: 'Monóculo e visão de longo prazo — trilha de Investimentos.', mode: u.superActive ? 'super' : 'gold', variant: 'invest', expr: 'orgulhoso' },
      { name: 'GOLD SUPER', desc: 'O leão verde-neon com raios. Exclusivo do plano Super.', mode: 'super', variant: '', expr: 'bravo' }
    ];
    return topbar() + `<h2 class="title-lg">🦁 Personagens</h2>
      <div class="chargrid">
      ${list.map(c => `<div class="charcard"><div class="mascot">${lionSVG({ expr: c.expr, mode: c.mode, variant: c.variant })}</div><b>${c.name}</b><span class="dim">${c.desc}</span></div>`).join('')}
      </div>`;
  }

  /* ---------- missões e baú ---------- */
  function missions() {
    const u = State.d();
    State.rollMissions(u); State.save();
    const dm = u.missions.d.map(m => `
      <div class="mission"><span>${m.claimed ? '✅' : '🎯'}</span>
        <div style="flex:1"><b style="font-size:13px">${m.txt}</b>
          <div class="pbar" style="margin-top:4px"><div style="width:${Math.min(100, m.prog / m.goal * 100)}%"></div></div>
        </div>
        ${m.claimed ? '<span class="gold">✔</span>' : m.prog >= m.goal ? `<button class="btn small" onclick="App.claimDaily('${m.id}')">💎${m.rew}</button>` : `<span class="dim">${m.prog}/${m.goal}</span>`}
      </div>`).join('');
    const wm = u.missions.w.map(m => `
      <div class="mission"><span>${m.claimed ? '✅' : '🗓️'}</span>
        <div style="flex:1"><b style="font-size:13px">${m.txt}</b>
          <div class="pbar" style="margin-top:4px"><div style="width:${Math.min(100, m.prog / m.goal * 100)}%"></div></div>
        </div>
        ${m.claimed ? '<span class="gold">✔</span>' : m.prog >= m.goal ? `<button class="btn small" onclick="App.claimWeekly('${m.id}')">💎${m.rew}</button>` : `<span class="dim">${m.prog}/${m.goal}</span>`}
      </div>`).join('');
    return topbar() + `
      <h2 class="title-lg">🎯 Missões</h2>
      <div class="card"><div class="spread"><h3>Diárias</h3><span class="dim">renovam à meia-noite</span></div>${dm}</div>
      <div class="card" style="margin-top:12px"><h3>Semanais</h3>${wm}</div>
      <div class="row" style="gap:10px;margin-top:14px">
        <button class="btn" onclick="go('chest')">🎁 Baú diário</button>
      </div>`;
  }
  function claimDaily(id) {
    const u = State.d();
    const m = u.missions.d.find(x => x.id === id);
    if (m && !m.claimed && m.prog >= m.goal) { m.claimed = true; State.addGems(u, m.rew); Snd.moeda(); particles(20); toast('+' + m.rew + ' 💎'); State.save(); go('missions'); }
  }
  function claimWeekly(id) {
    const u = State.d();
    const m = u.missions.w.find(x => x.id === id);
    if (m && !m.claimed && m.prog >= m.goal) { m.claimed = true; State.addGems(u, m.rew); Snd.levelup(); particles(30); toast('+' + m.rew + ' 💎'); State.save(); go('missions'); }
  }

  /* ---------- perfil ---------- */
  function profile() {
    const u = State.d();
    const lv = State.levelOf(u.xp);
    const nextXp = State.xpForLevel(lv + 1);
    const acc = u.correct + u.wrong ? Math.round(u.correct / (u.correct + u.wrong) * 100) : 0;
    const st = State.curStreak(u);
    return topbar() + `
      <div class="text-center" style="text-align:center">
        <div class="avatar-ring ${u.superActive ? 'super-frame' : ''}">${lionSVG({ mode: u.superActive ? 'super' : 'gold' })}</div>
        <h2 class="title-lg" style="margin-top:10px">${esc(u.name)} ${u.superActive ? '<span class="pill">SUPER ⚡</span>' : ''}</h2>
        <div class="row" style="justify-content:center;gap:16px;margin-top:6px">
          <span class="pill">${goldIc('xp')} ${u.xp} XP</span>
          <span class="pill">⭐ Nível ${lv}</span>
          <span class="pill">🔥 ${st.count} dias</span>
        </div>
        <div class="pbar" style="margin-top:10px;max-width:260px;margin-left:auto;margin-right:auto"><div style="width:${Math.min(100, Math.round((u.xp - State.xpForLevel(lv)) / Math.max(1, nextXp - State.xpForLevel(lv)) * 100))}%"></div></div>
        <p class="dim">${u.xp} / ${nextXp} XP para o nível ${lv + 1}</p>
      </div>
      <div class="card" style="margin-top:14px">
        <h3>Estatísticas</h3>
        <div class="spread" style="margin-top:8px"><span class="muted">Nós concluídos</span><b class="gold">${u.lessonsDone}</b></div>
        <div class="spread"><span class="muted">Precisão geral</span><b class="gold">${acc}%</b></div>
        <div class="spread"><span class="muted">Recorde de sequência</span><b class="gold">${st.best} dias</b></div>
        <div class="spread"><span class="muted">Duelos</span><b class="gold">${u.duels.won}V / ${u.duels.lost}D</b></div>
      </div>
      <div class="card" style="margin-top:12px">
        <h3>Progresso por curso</h3>
        ${Object.values(TRACKS).filter(tr => (u.courses || []).includes(tr.id)).map(tr => {
      const r = State.rankOf(tr.id, u);
      return `<div class="spread" style="margin-top:8px"><span class="muted">${tr.icon} ${tr.name}</span><b class="gold">${State.rankOf(tr.id, u).rank} · ${Math.round(r.pct * 100)}% · ${u.tracks[tr.id].xp || 0} XP</b></div>`;
    }).join('')}
      </div>
      <div class="card" style="margin-top:12px">
        <h3>Conquistas (${u.ach.length}/${State.ACHS.length})</h3>
        <div class="achgrid">
          ${State.ACHS.map(a => `<div class="ach ${u.ach.includes(a.id) ? 'got' : ''}"><span class="ic">${a.ic}</span>${a.txt}</div>`).join('')}
        </div>
      </div>
      <div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">
        <button class="btn ghost" onclick="go('chars')">🦁 Personagens</button>
        <button class="btn ghost" onclick="go('plans')">✨ GOLD Super</button>
        <button class="btn ghost" onclick="go('certs')">🎓 Certificados</button>
        <button class="btn ghost" onclick="State.logout();go('splash')">Sair</button>
      </div>`;
  }

  /* ---------- ligas ---------- */
  function leagues() {
    const u = State.d();
    const info = State.leagueInfo(u);
    const bots = State.leagueBots(u);
    const rows = [...bots, { name: u.name + ' (você)', xp: info.xp, me: true }].sort((a, b) => b.xp - a.xp);
    return topbar() + `
      <h2 class="title-lg">🏆 Liga semanal</h2>
      <p class="muted">Ganhe XP em lições para subir no ranking. Top 3 sobe de liga no fim da semana.</p>
      <div style="margin:12px 0">
        ${State.TIERS.map(t => `<div class="leaguetier ${t.n === info.tier.n ? 'cur' : ''}">
          <span style="font-size:24px">${t.ic}</span>
          <b style="flex:1">Liga ${t.n}</b>
          <span class="dim">${t.min}+ XP</span>
          ${t.n === info.tier.n ? '<span class="pill">Você está aqui</span>' : ''}
        </div>`).join('')}
      </div>
      <div class="card">
        <div class="spread"><h3>${info.tier.ic} Liga ${info.tier.n}</h3><span class="dim">semana ${info.xp} XP</span></div>
        ${rows.map((r, i) => `<div class="rankrow ${r.me ? 'me' : ''}">
          <span class="pos">${i + 1}º</span>
          <div class="avatar-s" style="width:34px;height:34px;font-size:15px">${r.me ? lionSVG({ mode: u.superActive ? 'super' : 'gold' }) : '🙂'}</div>
          <span style="flex:1">${esc(r.name)}</span><b class="gold">${r.xp} XP</b>
        </div>`).join('')}
      </div>`;
  }

  /* ---------- loja ---------- */
  function shop() {
    const u = State.d();
    return topbar() + `
      <h2 class="title-lg">🛒 Loja</h2>
      <p class="muted">Gaste suas gemas: <b class="gold">${u.gems} 💎</b></p>
      <div class="shopitem"><div class="ic">🧊</div><div style="flex:1"><b>Congelamento de sequência</b><br><span class="dim">Protege o streak do curso atual por 1 dia perdido (você tem ${State.curStreak(u).freezes})</span></div>
        <button class="btn small" onclick="App.buy('freeze')">💎 50</button></div>
      <div class="shopitem"><div class="ic">🔧</div><div style="flex:1"><b>Reparo de sequência</b><br><span class="dim">Recupera o streak que você perdeu ontem</span></div>
        <button class="btn small" onclick="App.buy('repair')">💎 100</button></div>
      <div class="shopitem"><div class="ic">🔋</div><div style="flex:1"><b>Recarga de energia</b><br><span class="dim">Energia cheia (25) agora mesmo</span></div>
        <button class="btn small" onclick="App.buy('energy')">💎 80</button></div>
      <div class="shopitem"><div class="ic">⚡</div><div style="flex:1"><b>Dobro de XP (24h)</b><br><span class="dim">Todos os ganhos de XP valerão x2</span></div>
        <button class="btn small" onclick="App.buy('xpboost')">💎 150</button></div>
      <div class="shopitem"><div class="ic">👑</div><div style="flex:1"><b>Coroa do Leão</b><br><span class="dim">${u.outfits.includes('coroa') ? 'Adquirida — toque para equipar' : 'Acessório de roupa para o leão Gold'}</span></div>
        <button class="btn small ${u.outfit === 'coroa' ? 'ghost' : ''}" onclick="App.buy('coroa')">${u.outfits.includes('coroa') ? (u.outfit === 'coroa' ? 'Equipado ✔' : 'Equipar') : '💎 200'}</button></div>
      <div class="shopitem"><div class="ic">🕶️</div><div style="flex:1"><b>Óculos Dourados</b><br><span class="dim">${u.outfits.includes('oculos') ? 'Adquirido — toque para equipar' : 'Estilo modelo dormindo no widget'}</span></div>
        <button class="btn small ${u.outfit === 'oculos' ? 'ghost' : ''}" onclick="App.buy('oculos')">${u.outfits.includes('oculos') ? (u.outfit === 'oculos' ? 'Equipado ✔' : 'Equipar') : '💎 150'}</button></div>
      <div class="row" style="gap:10px;margin-top:8px">
        <button class="btn ghost" onclick="go('chest')">🎁 Baú diário</button>
        <button class="btn ghost" onclick="go('plans')">✨ Super</button>
      </div>`;
  }
  function buy(item) {
    const u = State.d();
    const price = { freeze: 50, repair: 100, energy: 80, xpboost: 150, coroa: 200, oculos: 150 }[item];
    if (item === 'coroa' || item === 'oculos') {
      if (u.outfits.includes(item)) {
        u.outfit = u.outfit === item ? null : item;
        State.save(); toast(u.outfit ? 'Acessório equipado!' : 'Acessório removido.');
        return go('shop');
      }
      if (u.gems < price) return toast('Gemas insuficientes!');
      u.gems -= price; u.outfits.push(item); u.outfit = item;
      Snd.moeda(); particles(20); State.save(); toast('Comprado e equipado!');
      return go('shop');
    }
    if (u.gems < price) return toast('Gemas insuficientes!');
    const st = State.curStreak(u);
    if (item === 'freeze') { st.freezes++; toast('Congelamento comprado! 🧊'); }
    if (item === 'repair') {
      const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      if (st.last && st.last < y) { st.count++; st.last = y; toast('Sequência reparada! 🔧'); }
      else return toast('Sem sequência perdida para reparar.');
    }
    if (item === 'energy') { u.energy = 25; u.energyAt = Date.now(); toast('Energia cheia! 🔋'); }
    if (item === 'xpboost') { u.xpBoostUntil = Date.now() + 86400000; toast('Dobro de XP por 24h! ⚡'); }
    u.gems -= price; Snd.moeda(); State.save(); go('shop');
  }
  function chest() {
    const u = State.d();
    const t = State.today();
    u.lastChest = u.lastChest || '';
    return topbar() + `
      <h2 class="title-lg">🎁 Baú de recompensa</h2>
      <p class="muted">${u.lastChest === t ? 'Volte amanhã para outro baú!' : 'Toque no baú para abrir a recompensa do dia!'}</p>
      ${u.lastChest === t ? `<div class="chest">📭</div>`
      : `<div class="chest" onclick="App.openChest()">🧰</div>`}`;
  }
  function openChest() {
    const u = State.d();
    u.lastChest = State.today();
    const rew = 10 + Math.floor(Math.random() * 20);
    State.addGems(u, rew); Snd.levelup(); particles(50); State.save();
    dlg(`<div class="chest" style="animation:fadeUp .4s">🎉</div><h2>+${rew} 💎!</h2>
      <p class="muted">O leão GOLD está orgulhoso.</p>
      <button class="btn" style="margin-top:12px" onclick="closeDlg();go('missions')">Coletar</button>`);
  }

  /* ---------- planos / super ---------- */
  function plans() {
    const u = State.d();
    return topbar() + `
      <h2 class="title-lg">✨ Planos GOLDLIST</h2>
      <div class="plan ${!u.superActive ? 'hot' : ''}">
        <div class="spread"><h3>Gratuito</h3><span class="price">R$ 0</span></div>
        <ul><li>Leão GOLD dourado</li><li>Todas as trilhas e lições</li><li>Energia limitada (25, recarrega com o tempo)</li><li>Anúncios entre lições</li><li>CTFs e simuladores básicos</li></ul>
        ${!u.superActive ? '<span class="pill">Plano atual</span>' : `<button class="btn ghost" onclick="App.setSuper(false,true)">Voltar ao Gratuito</button>`}
      </div>
      <div class="plan ${u.superActive && !u.superIA ? 'hot' : ''}">
        <div class="spread"><h3>GOLD Super</h3><span class="price">R$ 19<span class="dim" style="font-size:13px">/mês</span></span></div>
        <ul><li>Leão verde com raios ⚡ e tema neon</li><li>Energia ilimitada</li><li>Sem anúncios</li><li>Laboratórios e simuladores completos</li><li>Selo SUPER no perfil</li></ul>
        ${u.superActive && !u.superIA ? '<span class="pill">Plano atual</span>' : `<button class="btn" onclick="App.setSuper(false)">Ativar Super (demo)</button>`}
      </div>
      <div class="plan ${u.superIA ? 'hot' : ''}">
        <div class="spread"><h3>Super com IA</h3><span class="price">R$ 34<span class="dim" style="font-size:13px">/mês</span></span></div>
        <ul><li>Tudo do Super</li><li>🤖 Tutor que explica seus erros</li><li>Mentor de pentest simulado</li><li>Análise de operações de trade</li><li>Revisão de carteira com IA</li></ul>
        ${u.superIA ? '<span class="pill">Plano atual</span>' : `<button class="btn" onclick="App.setSuper(true)">Ativar Super com IA (demo)</button>`}
      </div>
      <p class="dim">Modo demonstração local: nenhum pagamento é processado. Os benefícios são aplicados para você experimentar o app completo.</p>`;
  }
  function setSuper(ia, off) {
    const u = State.d();
    if (off) {
      u.superActive = false; u.superIA = false;
      document.body.classList.remove('super');
      const f = document.getElementById('superfx'); if (f) f.innerHTML = '';
      State.save(); toast('Você voltou ao plano Gratuito.'); go('plans'); return;
    }
    const wasSuper = u.superActive;
    u.superActive = true; u.superIA = !!ia; u.energy = 25;
    State.checkAchs(u); State.save();
    if (!wasSuper) {
      document.body.classList.add('super');
      if (!document.getElementById('superbolt')) {
        const f = document.getElementById('superfx');
        f.innerHTML = `<svg id="superbolt" viewBox="0 0 240 240" preserveAspectRatio="none">
          <path class="bolt" d="M6 8 l30 40 -16 4 34 44"/>
          <path class="bolt" d="M234 6 l-26 42 16 6 -30 40"/>
          <path class="bolt" d="M10 170 l28 -14 -8 22 30 -10"/>
          <path class="bolt" d="M230 176 l-26 -16 6 22 -28 -12"/></svg>`;
      }
      Snd.raio();
      dlg(`<div id="superlion" style="width:130px;margin:0 auto">${lionSVG({ expr: 'bravo', mode: 'super', bolt: true })}</div>
        <h2 style="margin-top:10px">GOLD SUPER ATIVADO ⚡</h2>
        <p class="muted">O leão dourado foi atingido pelos raios e agora é verde-neon. Todo o tema do app mudou.</p>
        ${u.superIA ? '<p class="pill" style="margin-top:8px">🤖 Tutor Super IA incluído</p>' : ''}
        <button class="btn" style="margin-top:14px" onclick="closeDlg();go('plans')">Incrível!</button>`);
      document.getElementById('superlion').classList.add('shaking');
      const fl = document.createElement('div'); fl.className = 'flash'; document.body.appendChild(fl);
      setTimeout(() => fl.remove(), 1700);
      particles(40, 'pt');
    } else { toast('Super com IA ' + (ia ? 'ativado 🤖' : 'ativo')); go('plans'); }
  }

  /* ---------- certificados ---------- */
  function certs() {
    const u = State.d();
    return topbar() + `<h2 class="title-lg">🎓 Certificados</h2>
      ${Object.values(TRACKS).map(tr => {
      const r = State.rankOf(tr.id, u);
      return `<div class="shopitem"><div class="ic">${r.pct >= 1 ? '🎓' : '⏳'}</div>
          <div style="flex:1"><b>${tr.name}</b><br><span class="dim">${r.done}/${r.total} nós</span></div>
          ${r.pct >= 1 ? `<button class="btn small" onclick="go('cert','${tr.id}')">Ver</button>` : '<span class="dim">em progresso</span>'}
        </div>`;
    }).join('')}`;
  }
  function cert(tid) {
    const u = State.d(); const tr = TRACKS[tid];
    const r = State.rankOf(tr.id, u);
    const dt = new Date().toLocaleDateString('pt-BR');
    return topbar() + `
      <div class="cert">
        <p class="dim" style="letter-spacing:3px">GOLDLIST · LISTA DE OURO</p>
        <div style="width:90px;margin:10px auto">${lionSVG({ expr: 'orgulhoso', mode: u.superActive ? 'super' : 'gold', variant: tr.char })}</div>
        <h1>CERTIFICADO DE CONCLUSÃO</h1>
        <p style="margin:12px 0">Certificamos que</p>
        <h2 style="font-size:26px" class="gold">${esc(u.name)}</h2>
        <p style="margin:12px 0">concluiu a trilha</p>
        <h3 class="gold" style="font-size:20px">${tr.name}</h3>
        <p class="muted" style="margin-top:10px">Patente alcançada: <b>${r.rank}</b><br>Emitido em ${dt}</p>
        <p class="dim" style="margin-top:14px;font-size:11px">Certificado educacional da plataforma GOLDLIST. Não confere credenciais profissionais regulamentadas.</p>
      </div>
      <button class="btn" style="margin-top:14px" onclick="window.print()">🖨️ Imprimir / PDF</button>`;
  }

  /* ---------- configurações / mais ---------- */
  function more() {
    return topbar() + `<h2 class="title-lg">Mais</h2>
      ${[['social', '🤝', 'Social, duelos e rankings'], ['terminal', '💻', 'Laboratório de terminal'], ['trade', '📈', 'Simulador de day trade'], ['wallet', '🏦', 'Simulador de carteira'], ['practice2', '🎯', 'Prática personalizada'], ['certs', '🎓', 'Certificados'], ['settings', '⚙️', 'Configurações'], ['plans', '✨', 'Planos e GOLD Super']].map(([s, ic, tx]) =>
      `<div class="shopitem" style="cursor:pointer" onclick="go('${s}')"><div class="ic">${ic}</div><div style="flex:1"><b>${tx}</b></div><span class="gold">›</span></div>`).join('')}
      <div class="disclaimer">🛡️ Hacking apenas ético, em ambientes autorizados. 📈 Conteúdo de trade e investimentos é educacional e simulado, sem promessa de lucro.</div>`;
  }
  function settings() {
    const u = State.d();
    return topbar() + `<h2 class="title-lg">⚙️ Configurações</h2>
      <div class="card2" style="margin-top:10px">
        <div class="spread"><span>Sons</span>
          <button class="btn small ${u.settings.sound ? '' : 'ghost'}" onclick="App.setSetting('sound')">${u.settings.sound ? 'Ligado' : 'Desligado'}</button></div>
        <div class="spread" style="margin-top:10px"><span>Lembretes diários</span>
          <button class="btn small ${u.settings.notif ? '' : 'ghost'}" onclick="App.setSetting('notif')">${u.settings.notif ? 'Ligado' : 'Desligado'}</button></div>
      </div>
      <h3 style="margin-top:16px">Sincronizar / backup</h3>
      <p class="dim">Exporte seu progresso e importe em outro dispositivo (offline-friendly).</p>
      <div class="row" style="gap:10px;margin-top:8px">
        <button class="btn ghost" onclick="App.exportData()">📤 Exportar dados</button>
        <label class="btn ghost" style="text-align:center">📥 Importar<input type="file" id="impfile" accept=".json" style="display:none" onchange="App.importData(this)"></label>
      </div>
      <h3 style="margin-top:16px">Conta</h3>
      <button class="btn ghost" style="margin-top:8px" onclick="App.resetProgress()">Reiniciar progresso</button>
      <button class="btn danger" style="margin-top:8px" onclick="State.logout();go('splash')">Sair da conta</button>
      <div class="disclaimer">GOLDLIST — app educacional. Hacking apenas ético e autorizado; trade e investimentos simulados, sem promessa de lucro.</div>`;
  }
  function setSetting(k) {
    const u = State.d();
    u.settings[k] = !u.settings[k];
    if (k === 'notif' && u.settings.notif && 'Notification' in window) {
      Notification.requestPermission().then(p => {
        if (p === 'granted') { toast('Lembretes ativados! 🔔'); try { new Notification('GOLDLIST 🦁', { body: 'Seu leão vai te lembrar de treinar todos os dias!' }); } catch (e) { } }
        else toast('Permissão de notificação negada pelo navegador.');
      });
    } else if (k === 'notif' && u.settings.notif) toast('Notificações não suportadas neste navegador.');
    State.save(); go('settings');
  }
  function exportData() {
    const u = State.d();
    const blob = new Blob([JSON.stringify({ goldlist: 1, user: u.name, data: u })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'goldlist-' + u.name + '.json'; a.click();
    toast('Dados exportados!');
  }
  function importData(input) {
    const f = input.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const j = JSON.parse(rd.result);
        if (!j.goldlist || !j.data) throw 0;
        State.db.data[j.user || State.me()] = j.data;
        State.save(); toast('Progresso importado!'); go('home');
      } catch (e) { toast('Arquivo inválido.'); }
    };
    rd.readAsText(f);
  }
  function resetProgress() {
    dlg(`<h2>Reiniciar tudo?</h2><p class="muted">Todo o progresso desta conta será apagado.</p>
      <button class="btn danger" style="margin-top:12px" onclick="delete State.db.data[State.me()];State.save();location.reload()">Sim, apagar</button>
      <button class="btn ghost" style="margin-top:8px" onclick="closeDlg()">Cancelar</button>`);
  }

  function practice() {
    return topbar() + `
    <h2 class="title-lg">🎯 Prática personalizada</h2>
    <p class="muted" style="margin:8px 0">Revise seus erros e pontos fracos. A IA do Super explica cada correção.</p>
    <div class="card"><b>Como funciona</b>
      <p class="muted" style="margin-top:6px">Priorizamos as questões que você errou nas lições, misturadas com exercícios das trilhas desbloqueadas.</p>
    </div>
    <button class="btn" style="margin-top:14px" onclick="Lesson.startPractice()">Começar prática</button>`;
  }

  /* ---------- TELA 2: OFENSIVA ---------- */
  function streak() {
    const u = State.d();
    const st = State.curStreak(u);
    if (!App._cal) { const n = new Date(); App._cal = { y: n.getFullYear(), m: n.getMonth() }; }
    const { y, m } = App._cal;
    const first = new Date(y, m, 1);
    const days = new Date(y, m + 1, 0).getDate();
    const offset = (first.getDay() + 6) % 7;
    let cells = '';
    for (let i = 0; i < offset; i++) cells += '<span class="cal-day empty"></span>';
    for (let d = 1; d <= days; d++) {
      const key = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const log = (u.log || {})[key];
      const isToday = key === State.today();
      const cls = 'cal-day' + (log && log.n > 0 ? ' hit' : '') + (log && log.shield ? ' shield' : '') + (isToday ? ' today' : '');
      cells += `<span class="${cls}">${log && log.shield && !(log.n > 0) ? '🛡️' : d}</span>`;
    }
    const wk = State.weekPracticed(u);
    const wkClaimed = u.weekGoal && u.weekGoal[State.weekId()];
    const societyOn = st.count >= 7 || (u.society);
    return `<div class="streak-page">
      <div class="streak-top">
        <button class="back" onclick="go('home')">✕</button>
        <b>Ofensiva</b>
        <button class="back" onclick="App.shareStreak()" aria-label="Compartilhar">↗</button>
      </div>
      <div class="streak-hero">
        <span class="big-flame">🔥</span>
        <div><h1>${st.count}</h1><p>${st.count === 1 ? '1 dia de ofensiva!' : st.count + ' dias de ofensiva!'}</p></div>
      </div>
      <div class="card2 shieldcard">
        <span class="ic">🛡️</span>
        <div style="flex:1"><b>${st.freezes} escudo(s) de ofensiva</b><br><span class="dim">Cada escudo protege sua sequência quando você perde um dia. Você ganhou 2 por começar uma sequência!</span></div>
      </div>
      <div class="card2 cal">
        <div class="spread"><button class="back" onclick="App.calMove(-1)">‹</button><b>${['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'][m]} ${y}</b><button class="back" onclick="App.calMove(1)">›</button></div>
        <div class="cal-grid">
          ${['S','T','Q','Q','S','S','D'].map(d => `<span class="cal-day head">${d}</span>`).join('')}${cells}
        </div>
        <p class="dim" style="text-align:center">Dourado = praticou · 🛡️ = salvo por escudo · contorno = hoje</p>
      </div>
      <div class="card2 goalcard">
        <div class="spread"><span>🗓️✅ <b>Meta da semana</b></span><span class="pill">${wk} / 7 DIAS</span></div>
        <div class="pbar" style="margin-top:8px"><div style="width:${Math.min(100, wk / 7 * 100)}%"></div></div>
        ${wk >= 7 && !wkClaimed ? `<button class="btn" style="margin-top:10px" onclick="App.claimWeekGoal()">🎉 Semana completa! Receber +50 💎</button>`
        : wkClaimed ? '<p class="gold" style="margin-top:8px">✅ Recompensa da semana coletada!</p>' : ''}
      </div>
      <div class="card2 society ${societyOn ? 'open' : ''}">
        <div class="spread"><span class="ic">${societyOn ? '🔓' : '🔒'}</span><b style="flex:1">Sociedade do Leão Dourado</b></div>
        <p class="muted" style="font-size:13px">${societyOn
        ? 'Bem-vindo! Moldura de perfil dourada, roupas para o leão e +30 💎 liberados.'
        : 'Complete 7 dias seguidos de ofensiva para entrar e ganhar recompensas exclusivas: moldura de perfil, roupas para o leão e gemas.'}</p>
        ${societyOn && !u.society ? '<button class="btn" onclick="App.joinSociety()">Entrar na Sociedade</button>' : ''}
      </div>
    </div>`;
  }
  function calMove(d) {
    let { y, m } = App._cal; m += d;
    if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; }
    App._cal = { y, m }; go('streak');
  }
  function claimWeekGoal() {
    const u = State.d();
    u.weekGoal = u.weekGoal || {}; u.weekGoal[State.weekId()] = true;
    State.addGems(u, 50); Snd.levelup(); particles(40);
    toast('Meta da semana concluída! +50 💎');
    State.save(); go('streak');
  }
  function joinSociety() {
    const u = State.d();
    u.society = true;
    if (!u.outfits.includes('coroa')) u.outfits.push('coroa');
    State.addGems(u, 30);
    Snd.levelup(); particles(50);
    toast('Sociedade do Leão Dourado desbloqueada! 👑 +30 💎');
    State.save(); go('streak');
  }
  function shareStreak() {
    const u = State.d();
    const st = State.curStreak(u);
    const cv = document.createElement('canvas'); cv.width = 600; cv.height = 315;
    const c = cv.getContext('2d');
    c.fillStyle = '#000'; c.fillRect(0, 0, 600, 315);
    c.strokeStyle = u.superActive ? '#2ECC40' : '#D4AF37'; c.lineWidth = 6; c.strokeRect(10, 10, 580, 295);
    c.fillStyle = u.superActive ? '#2ECC40' : '#F5D77A';
    c.font = 'bold 34px sans-serif'; c.textAlign = 'center';
    c.fillText('GOLDLIST', 300, 70);
    c.font = '80px sans-serif'; c.fillText('🔥 ' + st.count, 300, 170);
    c.font = '24px sans-serif'; c.fillStyle = '#bdbdbd';
    c.fillText(st.count === 1 ? 'dia de ofensiva!' : 'dias de ofensiva!', 300, 215);
    c.fillText('Venha treinar comigo! 🦁', 300, 265);
    try {
      const a = document.createElement('a');
      a.href = cv.toDataURL('image/png'); a.download = 'goldlist-ofensiva.png'; a.click();
      toast('Imagem da ofensiva gerada! 📸');
    } catch (e) { toast('Não foi possível gerar a imagem neste navegador.'); }
  }

  /* ---------- TELA 4: AMIGOS ---------- */
  function friends() {
    const u = State.d();
    u.friends = u.friends || [];
    const t = State.today();
    const gifts = u.gifts[t] || { sent: [], recv: [] };
    const recvCount = State.claimGifts ? (() => { const pend = u.friends.filter(f => !(u.gifts[t] || { recv: [] }).recv.includes(f)); return pend.length; })() : 0;
    const news = ['subiu para a Liga Ouro 🥇', 'completou 7 dias de ofensiva 🔥', 'capturou uma flag CTF 🚩', 'alcançou nova patente 🎖️', 'terminou uma seção inteira ⭐'];
    return topbar() + `
      <h2 class="title-lg">❤️ Amigos</h2>
      <h3>Novidades</h3>
      <div class="newsrow">
        ${u.friends.slice(0, 5).map((f, i) => `<div class="newsdot filled" title="${f}">${f[0].toUpperCase()}</div>`).join('')}
        ${Array.from({ length: Math.max(0, 5 - u.friends.slice(0, 5).length) }).map(() => '<button class="newsdot add" onclick="App.addFriendSearch()">+</button>').join('')}
      </div>
      ${u.friends.length ? u.friends.slice(0, 5).map((f, i) => `<p class="dim" style="margin:2px 0">• <b>${f}</b> ${news[i % news.length]}</p>`).join('') : '<p class="dim">Adicione amigos para ver as novidades deles aqui.</p>'}
      <div class="card2" style="margin-top:12px">
        <div class="row"><span style="font-size:24px">💎🔥</span><div style="flex:1"><b>Ofensiva compartilhada</b><br><span class="dim">Comece ofensivas dos amigos pra enviar e receber presentes todos os dias!</span></div></div>
        ${u.friends.length ? `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
          ${u.friends.map(f => `<button class="btn small ${gifts.sent.includes(f) ? 'ghost' : ''}" onclick="App.gift('${f}')">${gifts.sent.includes(f) ? '✔ presenteado' : '🎁 Presentear +2💎'}</button>`).join('')}
        </div>
        <button class="btn ${recvCount ? '' : 'ghost'}" style="margin-top:10px" onclick="App.recvGifts()">${recvCount ? `Abrir presentes (${recvCount}) +${recvCount * 3}💎` : 'Presentes de hoje já abertos'}</button>`
        : '<p class="dim" style="margin-top:8px">Adicione amigos para trocar presentes diários!</p>'}
      </div>
      <div class="card bigfriend">
        <div class="mascot" style="width:80px;margin:0 auto">${lionSVG({ expr: 'comemorando', mode: u.superActive ? 'super' : 'gold' })}</div>
        <h3>Comemore as conquistas com os seus amigos!</h3>
        <button class="btn" onclick="App.addFriendSearch()">ADICIONAR AMIGOS</button>
      </div>`;
  }
  function addFriendSearch() {
    const u = State.d();
    const bots = State.FRIENDS.map(f => f.name);
    const locals = Object.keys(State.db.data || {}).filter(n => n !== State.me() && !u.friends.includes(n));
    dlg(`<h2>Adicionar amigos</h2>
      <input class="field" id="fr-q" placeholder="Buscar por nome de usuário" oninput="App.frFilter()">
      <div id="fr-list" style="text-align:left"></div>
      <div class="row" style="gap:8px;margin-top:10px">
        <button class="btn small ghost" style="flex:1" onclick="App.importContacts()">📇 Importar contatos</button>
        <a class="btn small ghost" style="flex:1;text-decoration:none;text-align:center" href="https://wa.me/?text=${encodeURIComponent('Vem treinar comigo no GOLDLIST! 🦁 https://goldlist.app')}" target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn small ghost" style="flex:1;text-decoration:none;text-align:center" href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a>
      </div>
      <p class="dim" style="margin-top:8px">Ou compartilhe seu link de convite: <b class="gold">goldlist.app/i/${esc(u.name)}</b></p>
      <button class="btn ghost" style="margin-top:8px" onclick="closeDlg()">Fechar</button>`);
    frRenderList(bots.concat(locals).slice(0, 8), u);
  }
  function frRenderList(names, u) {
    document.getElementById('fr-list').innerHTML = names.length ? names.map(n => `<div class="mission">
      <span class="avatar-s" style="width:34px;height:34px;font-size:16px">${n[0].toUpperCase()}</span>
      <b style="flex:1;font-size:14px">${esc(n)}</b>
      ${u.friends.includes(n) ? '<span class="pill">amigo ✔</span>' : `<button class="btn small" onclick="App.addFriend('${n}')">Adicionar</button>`}
    </div>`).join('') : '<p class="dim">Ninguém encontrado com esse nome.</p>';
  }
  function frFilter() {
    const u = State.d();
    const q = (document.getElementById('fr-q').value || '').toLowerCase();
    const bots = State.FRIENDS.map(f => f.name);
    const locals = Object.keys(State.db.data || {}).filter(n => n !== State.me());
    frRenderList(bots.concat(locals).filter(n => n.toLowerCase().includes(q)).slice(0, 8), u);
  }
  function addFriend(n) {
    const u = State.d();
    if (!u.friends.includes(n)) { u.friends.push(n); State.save(); toast(n + ' adicionado! 🎉'); Snd.moeda(); }
    closeDlg(); go('friends');
  }
  function importContacts() {
    const u = State.d();
    const pool = State.FRIENDS.filter(f => !u.friends.includes(f.name)).slice(0, 2);
    pool.forEach(f => u.friends.push(f.name));
    State.save();
    toast(pool.length ? pool.length + ' amigos importados!' : 'Todos os contatos já são seus amigos!');
    closeDlg(); go('friends');
  }
  function gift(f) {
    if (State.sendGift(f)) { toast('Presente enviado para ' + f + '! +2 💎'); Snd.moeda(); }
    else toast('Você já presenteou ' + f + ' hoje.');
    go('friends');
  }
  function recvGifts() {
    const n = State.claimGifts();
    toast(n ? 'Você abriu ' + n + ' presente(s)! +' + (n * 3) + ' 💎' : 'Sem presentes novos hoje.');
    if (n) { Snd.moeda(); particles(20); }
    go('friends');
  }

  /* ---------- TELA 5: MAIS (folha) ---------- */
  function moreSheet() {
    const old = document.getElementById('sheetback');
    if (old && old.dataset.sheet) { old.remove(); return; }
    const back = document.createElement('div');
    back.id = 'sheetback';
    back.dataset.sheet = '1';
    back.className = 'sheet-back';
    back.onclick = e => { if (e.target === back) { back.remove(); document.querySelectorAll('#tabbar button').forEach(b => b.classList.remove('mais-active')); } };
    back.innerHTML = `<div class="sheet">
      <div class="sheet-grip"></div>
      <h2 style="margin-bottom:10px">Mais</h2>
      ${[['shop', '💎', 'Loja', 'gemas, escudos de ofensiva, energia e acessórios do leão'],
        ['plans', '✨', 'Assinatura', 'compare o Gratuito com o GOLD Super'],
        ['social', '🤝', 'Social e rankings', 'CTF, trade e grupos de estudo'],
        ['trade', '📈', 'Simulador de trade', ''],
        ['wallet', '🏦', 'Simulador de carteira', ''],
        ['terminal', '💻', 'Laboratório de terminal', ''],
        ['practice2', '🎯', 'Prática personalizada', ''],
        ['certs', '🎓', 'Certificados', ''],
        ['settings', '⚙️', 'Configurações', '']].map(([s, ic, tx, sub]) =>
      `<button class="shopitem" style="cursor:pointer;width:100%" onclick="App.sheetGo('${s}')"><div class="ic">${ic}</div><div style="flex:1;text-align:left"><b>${tx}</b>${sub ? `<br><span class="dim" style="font-size:12px">${sub}</span>` : ''}</div><span class="gold">›</span></button>`).join('')}
    </div>`;
    document.body.appendChild(back);
    document.querySelectorAll('#tabbar button').forEach(b => b.classList.toggle('mais-active', b.textContent.includes('Mais')));
  }
  function sheetGo(s) {
    document.getElementById('sheetback') && document.getElementById('sheetback').remove();
    go(s);
  }

  /* ---------- router ---------- */
  const TABS = [['home', 'home', 'Início'], ['practice2', 'book', 'Praticar'], ['missions', 'chest', 'Missões'], ['leagues', 'trophy', 'Ligas'], ['friends', 'heart', 'Amigos'], ['mais', 'more', 'Mais']];
  const INITS = { terminal: terminalInit, trade: tradeInit, wallet: walletInit };
  const CLEANUP = { trade: () => TradeSim.stop(), wallet: () => WalletSim.stop() };
  let scrollBound = false;
  function bindScroll() {
    if (scrollBound) return; scrollBound = true;
    window.addEventListener('scroll', () => {
      const b = document.getElementById('toTop');
      if (b) b.classList.toggle('hidden', window.scrollY < 600 || App.cur !== 'home');
    }, { passive: true });
  }

  function go(screen, param) {
    if (State.me() && !['splash', 'auth'].includes(screen)) {
      const u = State.d();
      State.rollMissions(u); State.tickStreak(u); State.tickEnergy(u); State.save();
      if (CLEANUP[cur]) CLEANUP[cur]();
      if (!u.onb || !u.onb.done) { cur = 'onboarding'; Ob.render(); return; }
    } else if (!State.me() && !['splash', 'auth'].includes(screen)) screen = 'auth';
    cur = screen;
    const v = document.getElementById('view');
    switch (screen) {
      case 'splash': v.innerHTML = splash(); tabbar(null); break;
      case 'auth': v.innerHTML = auth(); authTab('login'); tabbar(null); break;
      case 'onboarding': cur = 'onboarding'; Ob.render(); break;
      case 'home': v.innerHTML = home(); tabbar('home'); bindScroll(); break;
      case 'track': v.innerHTML = track(param); tabbar('home'); bindScroll(); break;
      case 'streak': v.innerHTML = streak(); tabbar('home'); break;
      case 'friends': v.innerHTML = friends(); tabbar('friends'); break;
      case 'result': v.innerHTML = result(); tabbar(null); break;
      case 'terminal': v.innerHTML = terminal(); tabbar('more'); INITS.terminal(); break;
      case 'ctf': v.innerHTML = ctf(param); tabbar('home'); break;
      case 'trade': v.innerHTML = trade(); tabbar('more'); INITS.trade(); break;
      case 'wallet': v.innerHTML = wallet(); tabbar('more'); INITS.wallet(); break;
      case 'social': v.innerHTML = social(); tabbar('more'); break;
      case 'chars': v.innerHTML = chars(); tabbar('chars'); break;
      case 'missions': v.innerHTML = missions(); tabbar('missions'); break;
      case 'chest': v.innerHTML = chest(); tabbar('missions'); break;
      case 'profile': v.innerHTML = profile(); tabbar('profile'); break;
      case 'leagues': v.innerHTML = leagues(); tabbar('leagues'); break;
      case 'shop': v.innerHTML = shop(); tabbar('missions'); break;
      case 'plans': v.innerHTML = plans(); tabbar('profile'); break;
      case 'certs': v.innerHTML = certs(); tabbar('profile'); break;
      case 'cert': v.innerHTML = cert(param); tabbar('profile'); break;
      case 'settings': v.innerHTML = settings(); tabbar('more'); break;
      case 'more': v.innerHTML = more(); tabbar('more'); break;
      case 'practice2': { const uu = State.d(); uu.practiceSeen = (uu.mistakes || []).length; State.save(); v.innerHTML = practice(); tabbar('practice2'); break; }
      default: v.innerHTML = home(); tabbar('home');
    }
  }
  function tabbar(active) {
    const tb = document.getElementById('tabbar');
    if (!active) { tb.classList.add('hidden'); return; }
    tb.classList.remove('hidden');
    const u = State.d();
    const hasNews = u && (u.mistakes || []).length > (u.practiceSeen || 0);
    tb.innerHTML = TABS.map(([s, ic, label]) => {
      const onclick = s === 'mais' ? `App.moreSheet()` : `go('${s}')`;
      const dot = s === 'practice2' && hasNews ? '<span class="reddot"></span>' : '';
      return `<button class="${s === active ? 'active' : ''}" onclick="${onclick}">${goldIc(ic)}${dot}<span>${label}</span></button>`;
    }).join('');
  }
  function closeResult() { closeDlg(); }
  function splash() {
    return `<div class="splash">
      <div class="fadeUp" style="width:160px">${lionSVG({ expr: 'serio', mode: 'gold' })}</div>
      <div class="logo fadeUp">GOLDLIST</div>
      <div class="tag fadeUp">Lista de Ouro do Conhecimento</div>
      <div class="fadeUp" style="width:80%"><button class="btn" onclick="go('auth')">Começar</button></div>
      <p class="dim fadeUp" style="max-width:300px;text-align:center">Segurança ética · IA · Day trade · Investimentos<br>Educação e simulação — sem promessa de lucro.</p>
    </div>`;
  }
  function auth() {
    return `<div class="splash" style="padding:20px">
      <div style="width:96px">${lionSVG({ expr: 'orgulhoso', mode: 'gold' })}</div>
      <div class="logo" style="font-size:30px">GOLDLIST</div>
      <div class="card" style="width:100%">
        <div class="row" style="gap:8px;margin-bottom:14px">
          <button class="btn small" id="tab-login" onclick="App.authTab('login')">Entrar</button>
          <button class="btn small ghost" id="tab-reg" onclick="App.authTab('reg')">Criar conta</button>
        </div>
        <div id="authform"></div>
      </div>
      <button class="btn ghost" style="width:80%" onclick="State.guest();go('onboarding')">Continuar como visitante</button>
    </div>`;
  }
  function authTab(which) {
    document.getElementById('tab-login').className = 'btn small ' + (which === 'login' ? '' : 'ghost');
    document.getElementById('tab-reg').className = 'btn small ' + (which === 'reg' ? '' : 'ghost');
    document.getElementById('authform').innerHTML = `
      <input class="field" id="a-name" placeholder="Seu nome de usuário" autocomplete="username">
      <input class="field" id="a-pass" type="password" placeholder="Senha" autocomplete="current-password">
      <div class="err" id="a-err"></div>
      <button class="btn" onclick="App.authGo('${which}')">${which === 'login' ? 'Entrar' : 'Criar conta'}</button>
      <p class="dim" style="margin-top:10px">O progresso fica salvo neste dispositivo. Use Exportar dados em Configurações para levar para outro.</p>`;
  }
  function authGo(which) {
    const name = document.getElementById('a-name').value;
    const pass = document.getElementById('a-pass').value;
    const r = which === 'login' ? State.login(name, pass) : State.register(name, pass);
    if (r.err) { document.getElementById('a-err').textContent = r.err; return; }
    const u = State.d();
    go(u.onb && u.onb.done ? 'home' : 'onboarding');
  }

  return {
    go, authTab, authGo, claimDaily, claimWeekly, submitFlag, toggleGroup, buy, openChest, setSuper,
    setSetting, exportData, importData, resetProgress, closeResult, claimResult,
    profilePrompt, upgradeGo, socialSignup, editProfile, setOutfit, changePass, changePassGo,
    coursePanel, switchCourse, addCourse, lockedMsg, tabbar, moreSheet, sheetGo,
    unitGuide, eventDetails, toCurrent, energyInfo,
    calMove, claimWeekGoal, joinSociety, shareStreak,
    addFriendSearch, frFilter, addFriend, importContacts, gift, recvGifts,
    get _result() { return _result; }, set _result(v) { _result = v; },
    get cur() { return cur; }
  };
})();

function go(s, p) { App.go(s, p); }
