/* GOLDLIST — motor de lições, exercícios, terminal simulado, teste de nível e prática */

/* ============ Terminal Simulado ============ */
const Terminal = (() => {
  const FS = {
    '/': ['home/'],
    '/home': ['analista/'],
    '/home/analista': ['README.txt', 'alvos/', 'scripts/', 'logs/'],
    '/home/analista/scripts': ['recon.sh', 'scan.sh'],
    '/home/analista/alvos': ['alvo.local', 'notas.md'],
    '/home/analista/logs': ['scan.log']
  };
  const FILES = {
    'README.txt': 'Laboratório GOLDLIST — ambiente 100% simulado e seguro.\nTodos os alvos aqui (alvo.local) são fictícios.\nHacking real sem autorização é crime. Use este espaço para aprender.',
    'recon.sh': '#!/bin/bash\n# reconhecimento passivo simulado\nwhois alvo.local\ndig alvo.local ANY',
    'scan.sh': '#!/bin/bash\nnmap -sV alvo.local',
    'alvo.local': 'HOST SIMULADO — nenhum sistema real é acessado.',
    'notas.md': '# Notas\n- escopo: apenas alvo.local\n- autorização: OK (lab)',
    'scan.log': 'PORT   STATE SERVICE\n22/tcp open  ssh\n80/tcp open  http\n443/tcp open https'
  };
  function create(box, opts = {}) {
    let cwd = opts.cwd || '/home/analista';
    const ran = new Set();
    function print(html) { const s = document.createElement('div'); s.innerHTML = html; box.appendChild(s); box.scrollTop = box.scrollHeight; }
    function out(text) { const s = document.createElement('div'); s.textContent = text; box.appendChild(s); box.scrollTop = box.scrollHeight; }
    const esc2 = esc;
    function resolve(arg) {
      if (!arg) return cwd;
      if (arg === '..') return cwd.split('/').slice(0, -1).join('/') || '/';
      if (arg === '~' || arg === '/home/analista') return '/home/analista';
      if (arg.startsWith('/')) return arg;
      return (cwd === '/' ? '' : cwd) + '/' + arg.replace(/\/+$/, '');
    }
    function run(raw) {
      const line = raw.trim(); if (!line) return;
      print(`<span class="cmd">analista@goldlist:${cwd}$</span> ${esc2(line)}`);
      const [cmd, ...args] = line.split(/\s+/);
      ran.add(cmd.toLowerCase());
      switch ((cmd || '').toLowerCase()) {
        case 'help': out('Comandos: help ls cd pwd cat whoami clear echo ping nmap md5 flag uname date sudo exit'); break;
        case 'ls': {
          const p = resolve(args[0]); const items = FS[p];
          out(items ? items.join('  ') : `ls: não é possível acessar '${args[0]}': pasta não encontrada`); break;
        }
        case 'cd': { const p = resolve(args[0] || '~'); if (FS[p]) { cwd = p; } else out(`cd: ${args[0]}: pasta não encontrada`); break; }
        case 'pwd': out(cwd); break;
        case 'cat': { const f = FILES[args[0]] || (FILES[resolve(args[0]).split('/').pop()]); out(f || `cat: ${args[0]}: arquivo não encontrado`); break; }
        case 'whoami': out('analista'); break;
        case 'uname': out('GoldlistLab 5.0-lts sim x86_64'); break;
        case 'date': out(new Date().toString()); break;
        case 'echo': out(args.join(' ')); break;
        case 'clear': box.innerHTML = ''; break;
        case 'ping': {
          const host = args[0] || 'alvo.local';
          out(`PING ${host} 56 bytes — ambiente simulado`);
          let i = 0; const iv = setInterval(() => { out(`64 bytes de ${host}: icmp_seq=${++i} ttl=64 tempo=${(Math.random() * 20 + 5).toFixed(1)} ms`); if (i >= 3) { clearInterval(iv); out(`--- ${host} estatísticas: 3 pacotes, 0% de perda ---`); } }, 220); break;
        }
        case 'nmap': {
          const host = args.find(a => !a.startsWith('-')) || 'alvo.local';
          out(`Iniciando varredura simulada de ${host} (laboratório seguro)...`);
          setTimeout(() => {
            out('PORT     STATE  SERVICE\n22/tcp   open   ssh\n80/tcp   open   http\n443/tcp  open   https\n1337/tcp open   waste (desafio CTF)\n\nVarredura concluída: 4 portas abertas (simuladas).');
          }, 500); break;
        }
        case 'md5': out(`md5("${args.join(' ') || ''}") = ${(() => { let h = 5381; const s = args.join(' '); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(16).padStart(8, '0').repeat(4); })()} (simulado)`); break;
        case 'flag': out('CTF{capstone} — flag do laboratório! Registre-a no desafio Capstone.'); break;
        case 'sudo': out('analista não está no arquivo sudoers. Este incidente será reportado. ;)'); break;
        case 'exit': out('Sessão encerrada (simulada). Recarregue a tela para novo terminal.'); break;
        default: out(`${cmd}: comando não encontrado — digite 'help'`);
      }
    }
    function prompt() {
      const row = document.createElement('div'); row.className = 'row';
      row.innerHTML = `<span class="cmd" style="white-space:nowrap">analista@goldlist:${cwd}$</span>`;
      const inp = document.createElement('input'); inp.autocomplete = 'off'; inp.spellcheck = false;
      row.appendChild(inp); box.appendChild(row); box.scrollTop = box.scrollHeight;
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { const v = inp.value; row.remove(); run(v); prompt(); } });
      setTimeout(() => inp.focus(), 60);
    }
    print(opts.banner || '<b style="color:#F5D77A">GOLDLIST Lab — terminal simulado</b>\nAmbiente 100% seguro e fictício. Digite <b>help</b> para comandos.\n');
    prompt();
    return { ran, print, out, runCmd: run };
  }
  return { create };
})();

/* ============ Motor de exercícios ============ */
const Lesson = (() => {
  let S = null; // sessão corrente

  function startLesson(tid, unitIdx, lessonIdx, onbFlow) {
    const u = State.d(); if (!u) return go('auth');
    State.tickEnergy(u);
    const lesson = TRACKS[tid].units[unitIdx].lessons[lessonIdx];
    if (lesson.type === 'chest') return openChestLesson(tid, unitIdx, lessonIdx);
    if (u.energy <= 0 && !u.superActive) {
      return dlg(`<div class="mascot">${lionSVG({ expr: 'bravo', mode: u.superActive ? 'super' : 'gold' })}</div><h2>Sem energia!</h2><p class="muted">A energia recarrega com o tempo (1 a cada 10 min), ou recarregue na loja.</p><button class="btn" style="margin-top:12px" onclick="closeDlg();go('shop')">Abrir Loja</button><button class="btn ghost" style="margin-top:8px" onclick="closeDlg()">Fechar</button>`);
    }
    if (!u.superActive) { u.energy--; u.energyAt = Date.now(); }
    S = { kind: 'lesson', tid, unitIdx, lessonIdx, lesson, exs: lesson.ex, i: 0, right: 0, wrong: 0, lessonXP: 0, gems: 0, onbFlow: !!onbFlow };
    render();
  }
  function openChestLesson(tid, unitIdx, lessonIdx) {
    const u = State.d();
    const lesson = TRACKS[tid].units[unitIdx].lessons[lessonIdx];
    const td = State.trackData(u, tid);
    const first = !td.done.includes(lesson.id);
    if (first) {
      td.done.push(lesson.id);
      State.addGems(u, 15);
      const st = State.curStreak(u); const t = State.today();
      if (st.last !== t) {
        st.count++; st.best = Math.max(st.best, st.count); st.last = t;
        if (st.count === 1 && !u.streakGift) { st.freezes += 2; u.streakGift = true; }
      }
      State.recordLog(u);
      State.checkAchs(u); State.save();
    }
    Snd.levelup(); particles(50);
    dlg(`<div class="chest">🧰</div><h2>Baú da seção aberto!</h2>
      <p class="muted">${first ? '+15 💎 de recompensa!' : 'Este baú já foi aberto.'}</p>
      <button class="btn" style="margin-top:12px" onclick="closeDlg();go('track','${tid}')">Continuar</button>`);
  }
  function startPlacement(tid, onbFlow) {
    S = { kind: 'placement', tid, exs: TRACKS[tid].placement, i: 0, correctCount: 0, lessonXP: 0, gems: 0, onbFlow: !!onbFlow };
    render();
  }
  function startJumpTest(tid, unitIdx) {
    const pool = TRACKS[tid]._pool || [];
    const exs = shuffle(pool).slice(0, 5);
    S = { kind: 'jump', tid, target: unitIdx, exs, i: 0, right: 0, wrong: 0, lessonXP: 0, gems: 0 };
    render();
  }
  function startPractice() {
    const u = State.d(); if (!u) return;
    const pool = [];
    (u.mistakes || []).slice(-12).forEach(m => {
      const ex = TRACKS[m.tid]?.units[m.ui]?.lessons[m.li]?.ex[m.ei];
      if (ex) pool.push({ ex, ref: m });
    });
    Object.keys(TRACKS).forEach(tid => {
      const td = State.trackData(u, tid);
      TRACKS[tid].units.forEach((un, ui) => un.lessons.forEach((l, li) => {
        if (td.done.includes(l.id) || State.lessonUnlocked(tid, ui, li, td)) {
          l.ex.slice(0, 2).forEach((ex, ei) => pool.push({ ex, ref: { tid, ui, li, ei } }));
        }
      }));
    });
    const exs = shuffle(pool).slice(0, 8).map(p => p.ex);
    if (!exs.length) return toast('Complete uma lição primeiro!');
    S = { kind: 'practice', exs, i: 0, right: 0, wrong: 0, lessonXP: 0, gems: 0 };
    render();
  }

  /* ---------- render ---------- */
  function render() {
    const u = State.d();
    const ex = S.exs[S.i];
    const prog = (S.i / S.exs.length) * 100;
    const head = S.kind === 'lesson'
      ? `<div class="lesson-top"><button class="back" onclick="Lesson.abort()">✕</button><div class="pbar"><div style="width:${prog}%"></div></div><div class="lives gold">⚡ ${u.superActive ? '∞' : u.energy}</div></div>`
      : `<div class="lesson-top"><button class="back" onclick="Lesson.abort()">✕</button><div class="pbar"><div style="width:${prog}%"></div></div><div class="lives gold">${S.kind === 'placement' ? 'Teste de nível' : 'Prática'}</div></div>`;
    const mascot = `<div class="mascot" style="width:64px;margin:0 auto 8px">${lionSVG({ expr: 'serio', mode: u.superActive ? 'super' : 'gold', variant: S.tid ? TRACKS[S.tid].char : '' })}</div>`;
    document.getElementById('view').innerHTML = head + mascot + `<div id="exbox">${renderEx(ex)}</div><div style="margin-top:16px"><button id="checkbtn" class="btn" disabled onclick="Lesson.check()">Verificar</button></div>`;
    if (ex.t === 'term') {
      const box = document.getElementById('termbox');
      Terminal._cur = Terminal.create(box, { banner: '<b style="color:#F5D77A">GOLDLIST Lab</b> — exercício de terminal.\n' });
      document.getElementById('checkbtn').disabled = false;
    }
    window.scrollTo(0, 0);
  }

  function renderEx(ex) {
    switch (ex.t) {
      case 'mc': return mcUI(ex.q, ex.opts);
      case 'tf': return `<div class="qcard"><div class="q">${esc(ex.q)}</div></div>` + mcUI('Verdadeiro ou falso?', ['Verdadeiro ✔', 'Falso ✘']);
      case 'fill': {
        let codeHtml = esc(ex.code);
        for (let k = 0; k < (ex.answers || []).length; k++) codeHtml = codeHtml.replace('___', `<span class="blank" data-b="${k}">&nbsp;</span>`);
        return `<div class="qcard"><div class="q">${esc(ex.q)}</div><div class="codebox">${codeHtml}</div>
          <div class="textin"><input id="fillin" autocomplete="off" spellcheck="false" placeholder="${esc((ex.answers || []).map(() => '___').join(' '))}" style="text-align:center"></div>
          ${ex.bank ? `<div class="bank">${ex.bank.map(b => `<button class="chip" onclick="Lesson.bank(this,'${esc(b)}')">${esc(b)}</button>`).join('')}</div>` : ''}</div>`;
      }
      case 'order': return `<div class="qcard"><div class="q">${esc(ex.q)}</div><p class="dim">Toque nos itens na ordem correta.</p></div>
        <div class="orderlist" id="orderpool">${shuffle(ex.items.map((it, i) => ({ it, i }))).map(o => `<div class="orderitem" data-i="${o.i}" onclick="Lesson.pickOrder(this)"><span class="n">?</span>${esc(o.it)}</div>`).join('')}</div>
        <div id="orderpicked"></div>`;
      case 'chart': {
        const cs = PATTERNS[ex.pattern] || PATTERNS.doji;
        return `<div class="qcard"><div class="q">${esc(ex.q)}</div></div><div class="candlechart">${candlesSVG(cs)}</div>` + mcUI('Identifique o padrão:', ex.opts);
      }
      case 'sim': return `<div class="qcard"><div class="q">${esc(ex.q)}</div></div><div class="candlechart">${candlesSVG(ex.candles)}</div>` + mcUI('Sua leitura:', ex.opts);
      case 'term': return `<div class="qcard"><div class="q">${esc(ex.q)}</div></div>
        <div class="term" id="termbox"></div>
        <p class="dim" style="margin:8px 0">Comandos executados: <b id="termlist" class="gold">—</b></p>`;
      case 'story': return `<div class="qcard"><div class="q">📖 História</div><p class="muted" style="text-align:left;margin-top:8px">${esc(ex.text)}</p></div>` + mcUI(ex.q, ex.opts);
      case 'proj': return `<div class="qcard"><div class="q">🧪 Mini-projeto guiado</div><p class="muted" style="text-align:left;margin-top:8px">${esc(ex.text)}</p></div>
        <div class="codebox">${esc(ex.steps.map(s => s.code).join('\n'))}</div>` + mcUI('Etapa 1: ' + ex.steps[0].q, ex.steps[0].opts) + `<input type="hidden" id="projstep" value="0">`;
      default: return '<p>Exercício desconhecido.</p>';
    }
  }
  function mcUI(q, opts) {
    return `<div class="qcard" style="padding:12px"><div class="q" style="font-size:15px">${esc(q)}</div></div>
      <div id="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}" onclick="Lesson.sel(this)">${esc(o)}</button>`).join('')}</div>`;
  }
  let selIdx = -1, orderSel = [], projIdx = 0;
  window.Lesson_selHook = null;

  function sel(btn) {
    document.querySelectorAll('.opt').forEach(b => b.classList.remove('sel'));
    btn.classList.add('sel'); selIdx = +btn.dataset.i;
    const btn2 = document.getElementById('checkbtn'); if (btn2) btn2.disabled = false;
    Snd.click();
  }
  function bank(chip, val) {
    const inp = document.getElementById('fillin'); if (!inp) return;
    chip.classList.add('used');
    inp.value = (inp.value + ' ' + val).trim();
    document.getElementById('checkbtn').disabled = false;
  }
  function pickOrder(div) {
    if (div.classList.contains('ghosted')) return;
    div.classList.add('ghosted');
    orderSel.push(+div.dataset.i);
    const n = orderSel.length;
    document.querySelector('#orderpicked') && (document.getElementById('orderpicked').innerHTML = orderSel.map(i => {
      const orig = S.exs[S.i].items[i]; return `<div class="orderitem" style="opacity:.95"><span class="n">${orderSel.length ? '' : ''}${n}</span>${esc(orig)}</div>`;
    }).join(''));
    if (orderSel.length >= S.exs[S.i].items.length) document.getElementById('checkbtn').disabled = false;
  }

  /* ---------- verificação ---------- */
  function norm(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }

  function currentAnswer(ex) {
    switch (ex.t) {
      case 'mc': case 'chart': case 'sim': case 'story': return selIdx === ex.a;
      case 'tf': return selIdx === (ex.a ? 0 : 1);
      case 'fill': {
        const v = norm(document.getElementById('fillin').value);
        return (ex.answers || []).map(norm).every(a => v.includes(a));
      }
      case 'order': return orderSel.join(',') === ex.items.map((_, i) => i).join(',');
      case 'term': {
        const t = Terminal._cur;
        return t ? ex.need.every(c => [...t.ran].some(r => r === c.toLowerCase())) : false;
      }
      case 'proj': return selIdx === ex.steps[projIdx].a;
    }
    return false;
  }

  function check() {
    const ex = S.exs[S.i];
    const ok = currentAnswer(ex);
    const u = State.d();
    document.getElementById('checkbtn').disabled = true;
    if (ex.t === 'proj' && ok && projIdx < ex.steps.length - 1) {
      projIdx++; selIdx = -1; Snd.acerto();
      const box = document.getElementById('opts');
      box.innerHTML = mcUI('Etapa ' + (projIdx + 1) + ': ' + ex.steps[projIdx].q, ex.steps[projIdx].opts);
      document.getElementById('checkbtn').disabled = true;
      return;
    }
    if (ok) {
      S.right++; if (S.kind !== 'placement') { u.correct++; State.missionProg(u, 'correct', 1); }
      if (S.kind === 'placement') S.correctCount++;
      S.lessonXP += 2; Snd.acerto();
      fb(true, ex.why || 'Correto!');
    } else {
      S.wrong++; if (S.kind !== 'placement') {
        u.wrong++;
        if (!u.superActive) u.energy = Math.max(0, (u.energy == null ? 25 : u.energy) - 1);
        if (S.kind === 'lesson') {
          const ref = { tid: S.tid, ui: S.unitIdx, li: S.lessonIdx, ei: S.exs.indexOf(ex) };
          if (!u.mistakes.some(m => m.tid === ref.tid && m.ui === ref.ui && m.li === ref.li && m.ei === ref.ei)) u.mistakes.push(ref);
          if (u.mistakes.length > 60) u.mistakes.shift();
        }
      }
      Snd.erro();
      fb(false, (ex.why || 'Resposta incorreta.') + (u.superIA ? '<br><b>🤖 Tutor Super IA:</b> ' + (ex.why ? 'Reveja o conceito acima: entenda o "porquê" antes de tentar de novo. Dica: ' + whyHint(ex) : whyHint(ex)) : ''));
    }
    State.save();
  }
  function whyHint(ex) {
    const h = {
      mc: 'Elimine as opções absurdas e compare o que resta com a definição.',
      tf: 'Procure palavras absolutas ("sempre", "nunca") — costumam indicar "falso".',
      fill: 'Releia o comando completo e pense no que falta semanticamente.',
      order: 'Comece pelo passo que precisa acontecer antes de todos os outros.',
      chart: 'Olhe corpo e sombras: quem dominou o período?',
      sim: 'Compare abertura e fechamento do(s) último(s) candle(s).',
      term: 'Digite os comandos pedidos no terminal acima.',
      proj: 'Siga a etapa: o código mostra a estrutura, complete o conceito.',
      story: 'Extraia a lição de segurança ou de mercado do caso narrado.'
    }[ex.t] || '';
    return h;
  }

  function fb(ok, msg) {
    const u = State.d();
    const f = document.createElement('div');
    f.className = 'feedback' + (ok ? '' : ' bad');
    f.innerHTML = `<div class="spread"><div style="width:56px">${lionSVG({ expr: ok ? 'orgulhoso' : 'bravo', mode: u.superActive ? 'super' : 'gold' })}</div>
      <div style="flex:1;text-align:left"><h3 style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${ok ? 'Muito bem!' : 'Quase!'}</h3><p class="muted" style="font-size:14px">${msg}</p></div></div>
      <button class="btn" style="margin-top:12px;background:${ok ? '' : 'linear-gradient(135deg,#ff7b6b,#c0392b)'};color:${ok ? '' : '#fff'}" onclick="Lesson.next()">Continuar</button>`;
    document.body.appendChild(f);
    requestAnimationFrame(() => f.classList.add('show'));
    Lesson._fb = f;
  }

  function next() {
    if (Lesson._fb) { Lesson._fb.remove(); Lesson._fb = null; }
    selIdx = -1; orderSel = []; projIdx = 0; Terminal._cur = null;
    S.i++;
    if (S.i >= S.exs.length) return finish();
    render();
  }

  function finish() {
    const u = State.d();
    let xpGain = 0, gemGain = 0;
    if (S.kind === 'jump') {
      const need = Math.ceil(S.exs.length * .7);
      if (S.right >= need) {
        const tr = TRACKS[S.tid]; const td = State.trackData(u, S.tid);
        let skipped = 0;
        for (let i = 0; i < S.target; i++) tr.units[i].lessons.forEach(l => { if (!td.done.includes(l.id)) { td.done.push(l.id); skipped++; } });
        State.addGems(u, 5); State.save();
        dlg(`<div style="width:90px;margin:0 auto">${lionSVG({ expr: 'comemorando', mode: u.superActive ? 'super' : 'gold' })}</div>
          <h2>Unidade liberada! 🏆</h2>
          <p class="muted">Você acertou ${S.right}/${S.exs.length} e pulou ${skipped} nó(s). +5 💎</p>
          <button class="btn" style="margin-top:12px" onclick="closeDlg();go('track','${S.tid}')">Ir para a unidade</button>`);
      } else {
        State.save();
        dlg(`<div style="width:90px;margin:0 auto">${lionSVG({ expr: 'bravo', mode: u.superActive ? 'super' : 'gold' })}</div>
          <h2>Quase!</h2>
          <p class="muted">Você acertou ${S.right}/${S.exs.length}. São necessários ${need} acertos para pular a unidade. Continue praticando!</p>
          <button class="btn" style="margin-top:12px" onclick="closeDlg();go('track','${S.tid}')">Ok, vou treinar</button>`);
      }
      particles(30);
      return;
    }
    if (S.kind === 'lesson') {
      const acc = S.right + S.wrong ? S.right / (S.right + S.wrong) : 0;
      xpGain = Math.round(S.lesson.xp * (S.wrong === 0 ? 1.25 : acc));
      gemGain = S.wrong === 0 ? 3 : 2;
      const td = State.trackData(u, S.tid);
      if (!td.done.includes(S.lesson.id)) {
        td.done.push(S.lesson.id);
        u.lessonsDone++; State.missionProg(u, 'lesson', 1); State.missionProg(u, 'wlesson', 1);
      }
      const st = State.curStreak(u); const t = State.today();
      if (st.last !== t) {
        st.count++; st.best = Math.max(st.best, st.count); st.last = t;
        if (st.count === 1 && !u.streakGift) { st.freezes += 2; u.streakGift = true; }
      }
      State.checkAchs(u);
      const meta = [
        [1, 'Mestre de ouro puro!', 'Perfeito! O Gold está muito orgulhoso. 🦁'],
        [.75, 'Aprendiz de grande mestre', 'Quase perfeito — continue brilhando!'],
        [.5, 'Leão de garra!', 'Bom trabalho — a prática leva à maestria.'],
        [0, 'Persistência de leão', 'Errar faz parte. A prática personalizada te espera!']
      ].find(m => acc >= m[0]);
      App._result = {
        tid: S.tid, unitIdx: S.unitIdx, lessonIdx: S.lessonIdx,
        title: meta[1], phrase: meta[2], xp: xpGain, gems: gemGain,
        matches: S.right + S.wrong, leveled: null
      };
      if (S.onbFlow) App._result.onbFlow = true;
      State.save();
      return go('result');
    }
    if (S.kind === 'placement') {
      const acc = S.correctCount / S.exs.length;
      const td = State.trackData(u, S.tid);
      td.placed = true;
      td.level = acc >= .9 ? 3 : acc >= .7 ? 2 : acc >= .45 ? 1 : 0;
      State.save();
      const cont = S.onbFlow ? 'Ob.afterPlacement()' : `go('track','${S.tid}')`;
      dlg(`<div class="mascot" style="width:110px;margin:0 auto">${lionSVG({ expr: 'comemorando', mode: u.superActive ? 'super' : 'gold', variant: TRACKS[S.tid].char })}</div>
        <h2 class="title-lg" style="margin-top:10px">Teste concluído!</h2>
        <p class="muted">Você acertou ${S.correctCount} de ${S.exs.length}.</p>
        <p class="pill" style="margin:10px auto">Nível definido: <b>${TRACKS[S.tid].levels[td.level]}</b></p>
        <button class="btn" style="margin-top:14px" onclick="App.closeResult();${cont}">Ver minha trilha</button>`);
      return;
    }
    const xpP = S.right * 3 + (S.right === S.exs.length ? 10 : 0);
    State.addXP(u, xpP);
    State.recordLog(u);
    u.practiceStreak++;
    State.missionProg(u, 'xp', xpP);
    State.checkAchs(u); State.save();
    dlg(`<div class="mascot" style="width:110px;margin:0 auto">${lionSVG({ expr: 'orgulhoso', mode: u.superActive ? 'super' : 'gold' })}</div>
      <h2 class="title-lg" style="margin-top:10px">Prática concluída!</h2>
      <div class="row" style="justify-content:center;gap:24px;margin:14px 0">
        <div><b class="gold" style="font-size:22px">+${xpP}</b><br><span class="dim">XP</span></div>
        <div><b class="gold" style="font-size:22px">${S.right}/${S.exs.length}</b><br><span class="dim">acertos</span></div>
      </div>
      <button class="btn" style="margin-top:16px" onclick="App.closeResult();go('home')">Continuar</button>`);
  }

  function abort() { if (Lesson._fb) { Lesson._fb.remove(); Lesson._fb = null; } closeDlg(); go(S && ['lesson','jump'].includes(S.kind) ? 'track' : 'home', S && S.tid); }

  return { startLesson, startPlacement, startJumpTest, startPractice, check, next, sel, bank, pickOrder, abort, get S() { return S; } };
})();
