/* CS330 quiz UI — practice sessions, mock exam, dashboard. State lives in localStorage only. */
(function () {
  'use strict';
  const QZ = window.QZ;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app');

  const LEC = { 9: 'L9 Threads', 10: 'L10 CPU scheduling', 11: 'L11 Locks', 12: 'L12 CV & Semaphore', 13: 'L13 Concurrency bugs', 14: 'L14 I/O & Storage', 15: 'L15 File system', 16: 'L16 Fast File System', 17: 'L17 Crash consistency' };
  const TYPE = { cloze: '빈칸', tf: 'T/F', mcq: '복수선택', short: '서술', calc: '계산', order: '순서', match: '매칭', sim: '시뮬레이션' };
  const genKind = q => { if (q._gk === undefined) { try { q._gk = QZ.gens[q.gen]().kind === 'sim' ? 'sim' : 'calc'; } catch (e) { q._gk = 'calc'; } } return q._gk; };
  const typeOf = q => (q.t === 'gen' ? genKind(q) : q.t);
  /* generated items: new instance each time; sim generators yield t:'sim' */
  const instOf = item => {
    if (item.t !== 'gen' || genKind(item) !== 'sim') return QZ.instantiate(item);
    const inst = QZ.gens[item.gen]();
    return QZ.normSim(Object.assign({}, item, inst, { t: 'sim', gen: item.gen, id: item.id, tag: QZ.GEN_LABEL[item.gen] }));
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- text helpers ---------- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const inl = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const stepsBox = t => t ? '<div class="steps">' + String(t).split('\n').filter(l => l.trim()).map(l => '<div>' + inl(l.trim()) + '</div>').join('') + '</div>' : '';
  function fmt(s) {
    s = String(s == null ? '' : s); const out = []; const re = /```(\w*)\n([\s\S]*?)```/g; let last = 0, m;
    while ((m = re.exec(s))) { out.push(inl(s.slice(last, m.index))); out.push('<pre><code>' + esc(m[2].replace(/\n$/, '')) + '</code></pre>'); last = re.lastIndex; }
    out.push(inl(s.slice(last))); return out.join('');
  }

  /* ---------- progress (localStorage, tolerant of failure) ---------- */
  /* keys are namespaced per course/exam: several quizzes share one origin (github.io/Exam) */
  const NS = 'cs30300/final', LS = NS + ':progress', LS_THM = 'exam:theme';
  let P = { v: 1, items: {}, hist: [], archive: {} };
  try { const r = localStorage.getItem(LS); if (r) P = Object.assign(P, JSON.parse(r)); } catch (e) { /* private mode etc. */ }
  P.archive = P.archive || {};
  const activeAll = () => QZ.bank.filter(q => !P.archive[q.id]);
  /* quiz/practice excludes essay (short) items: they live in the mock-exam pool only */
  const active = () => activeAll().filter(q => q.t !== 'short');
  const saveP = () => { try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) { /* ignore */ } };
  const DAY = 864e5, GAP = [0, 1, 3, 7, 14];
  function statusOf(id) {
    const s = P.items[id];
    if (!s || !s.n) return 'new';
    if (s.last !== 'ok') return 'weak';
    return s.streak >= 2 ? 'mastered' : 'learning';
  }
  function isDue(id) {
    const s = P.items[id]; if (!s || !s.n) return true;
    if (s.last !== 'ok') return true;
    return Date.now() > s.ts + GAP[Math.min(s.streak, 4)] * DAY;
  }
  function record(id, res) {
    const prev = P.items[id] ? Object.assign({}, P.items[id]) : null;
    const s = P.items[id] || (P.items[id] = { n: 0, c: 0, streak: 0, ts: 0, last: '' });
    s.n++; s.ts = Date.now(); s.last = res;
    if (res === 'ok') { s.c++; s.streak++; } else s.streak = 0;
    P.hist.push([Date.now(), res === 'ok' ? 1 : 0]); if (P.hist.length > 4000) P.hist.splice(0, 1000);
    saveP();
    return prev;
  }
  function undoRecord(id, prev) { // used by "mark as correct"
    if (prev) P.items[id] = prev; else delete P.items[id];
    P.hist.pop(); saveP();
  }
  function toggleArchive(id) { if (P.archive[id]) delete P.archive[id]; else P.archive[id] = 1; saveP(); return !!P.archive[id]; }

  /* ---------- per-type handlers ---------- */
  const H = {};
  const primary = alts => alts[0];

  H.cloze = {
    prep(q) { if (!q._p) q._p = QZ.parseCloze(q.text); },
    render(q) {
      H.cloze.prep(q);
      const html = q._p.parts.map(p => p.t !== undefined ? inl(p.t) :
        `<input class="blank" data-b="${p.b}" size="${Math.max(5, Math.min(26, Math.max(...q._p.blanks[p.b].map(a => a.length)) + 2))}" autocomplete="off" data-protonpass-ignore="true" data-1p-ignore data-lpignore="true" data-bwignore="true" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="blank ${p.b + 1}">`).join('');
      return `<div class="q cloze">${html}</div>`;
    },
    read: (q, el) => $$('input.blank', el).map(i => i.value),
    restore: (q, el, ans) => $$('input.blank', el).forEach((i, k) => { i.value = ans[k] || ''; }),
    grade(q, ans, hinted) {
      H.cloze.prep(q);
      const oks = q._p.blanks.map((alts, i) => QZ.blankOK(ans[i] || '', alts));
      const all = oks.every(Boolean);
      return { res: all ? (hinted ? 'hint' : 'ok') : 'wrong', oks, pts: oks.filter(Boolean).length / oks.length };
    },
    reveal(q, el, ans, g) {
      $$('input.blank', el).forEach((i, k) => { i.classList.add(g.oks[k] ? 'ok' : 'bad'); i.readOnly = true; });
    },
    solution(q, ans, g) {
      const filled = q._p.parts.map(p => p.t !== undefined ? inl(p.t) : `<b>${esc(primary(q._p.blanks[p.b]))}</b>`).join('');
      const alias = q._p.blanks.filter(b => b.length > 1).map(b => esc(b.join(' / '))).join(' · ');
      return `<div>${filled}</div>` + (alias ? `<div class="small">허용 표기: ${alias}</div>` : '') + (q.note ? `<div style="margin-top:6px">${fmt(q.note)}</div>` : '');
    },
  };

  H.tf = {
    render(q) { return `<div class="q">${fmt(q.q)}</div><div class="tf"><button class="tfb" data-v="1">True (T)</button><button class="tfb" data-v="0">False (F)</button></div>`; },
    read: (q, el) => { const b = $('.tfb.sel', el); return b ? b.dataset.v === '1' : null; },
    restore: (q, el, ans) => { if (ans !== null && ans !== undefined) $(`.tfb[data-v="${ans ? 1 : 0}"]`, el).classList.add('sel'); },
    grade: (q, ans) => ({ res: ans === q.a ? 'ok' : 'wrong', pts: ans === q.a ? 1 : 0 }),
    reveal(q, el, ans) {
      $$('.tfb', el).forEach(b => { const v = b.dataset.v === '1'; b.disabled = true; if (v === q.a) b.classList.add('right'); else if (v === ans) b.classList.add('wrong'); });
    },
    solution: q => `<b>정답: ${q.a ? 'True' : 'False'}</b><div>${fmt(q.why || '')}</div>`,
  };

  H.mcq = {
    render(q) {
      return `<div class="q">${fmt(q.q)}</div>${q.code ? '<pre><code>' + esc(q.code) + '</code></pre>' : ''}<div class="small">Select all that apply (more than one may be correct)</div><div class="opts">` +
        q.opts.map((o, i) => `<button class="opt" data-k="${i}"><span class="k">${String.fromCharCode(97 + i)}.</span><span>${fmt(o)}</span></button>`).join('') + '</div>';
    },
    read: (q, el) => $$('.opt.sel', el).map(b => +b.dataset.k),
    restore: (q, el, ans) => ans.forEach(k => $(`.opt[data-k="${k}"]`, el).classList.add('sel')),
    grade(q, ans) {
      const r = QZ.gradeMcq(q, ans);
      return { res: r.exact ? 'ok' : (r.diff === 1 ? 'partial' : 'wrong'), pts: r.exact ? 1 : (r.diff === 1 ? 0.5 : 0), diff: r.diff };
    },
    reveal(q, el, ans) {
      const want = new Set(q.ansIdx);
      $$('.opt', el).forEach(b => {
        const k = +b.dataset.k, picked = ans.includes(k); b.disabled = true; b.classList.remove('sel');
        if (picked && want.has(k)) b.classList.add('right'); else if (picked) b.classList.add('wrong'); else if (want.has(k)) b.classList.add('miss');
      });
    },
    solution: q => `<b>정답: ${q.ansIdx.map(i => String.fromCharCode(97 + i)).join(', ')}</b><div>${fmt(q.why || '')}</div>`,
  };

  H.calc = {
    render(q) {
      return `<div class="q">${fmt(q.q)}</div>${q.tag ? '<div class="small">Type: ' + esc(q.tag) + ' (values change every time)</div>' : ''}<input class="line" id="calcIn" autocomplete="off" data-protonpass-ignore="true" data-1p-ignore data-lpignore="true" data-bwignore="true" autocapitalize="off" spellcheck="false" placeholder="${q.kind === 'num' ? 'number (0x.. and 2^n accepted)' : 'value (hex, or fault)'}">`;
    },
    read: (q, el) => $('input.line', el).value,
    restore: (q, el, ans) => { $('input.line', el).value = ans || ''; },
    grade(q, ans) { const r = QZ.checkCalc(q, ans); return { res: r.ok ? 'ok' : 'wrong', pts: r.ok ? 1 : 0 }; },
    reveal(q, el, ans, g) { const i = $('input.line', el); i.classList.add(g.res === 'ok' ? 'ok' : 'bad'); i.readOnly = true; },
    solution: q => `<b>정답: ${esc(QZ.fmtAns(q))}</b>${stepsBox(q.steps)}`,
  };

  H.short = {
    render(q) { return `<div class="q">${fmt(q.q)}</div><textarea placeholder="Write your answer first (the exam is closed book). 1–3 lines is enough." aria-label="answer"></textarea>`; },
    read: (q, el) => $('textarea', el).value,
    restore: (q, el, ans) => { $('textarea', el).value = ans || ''; },
    grade: () => ({ res: 'pending', pts: 0 }),
    reveal(q, el) { $('textarea', el).readOnly = true; },
    solution(q, ans, g, opt = {}) {
      const checks = (q.keys || []).map((k, i) => `<li><input type="checkbox" class="key" data-i="${i}" id="key${opt.uid || 0}_${i}"${opt.checked && opt.checked[i] ? ' checked' : ''}><label for="key${opt.uid || 0}_${i}">${fmt(k)}</label></li>`).join('');
      return `<div class="model">${fmt(q.model)}</div><div class="small" style="margin-top:10px">Tick the key points your answer contained (self-grading)</div><ul class="keys">${checks}</ul>`;
    },
  };


  /* ---- ORDER: chip pool + numbered slots; tap or drag, inserting pushes the others ---- */
  const MOVE_MS = 200, EASE = 'cubic-bezier(.2,.8,.2,1)';
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  H.order = {
    render(q) {
      const n = q.steps.length, recall = q.mode === 'recall';
      const items = q.steps.map((t, i) => ({ t, ci: i })).concat(recall ? (q.distract || []).map(t => ({ t, ci: -1 })) : []);
      q._o = { items: shuffle(items), slots: new Array(n).fill(null), arm: null, dragEnd: -1000, dragK: null, view: null, over: null };
      if (!recall && n > 1 && q._o.items.every((it, k) => it.ci === k)) q._o.items.reverse();
      return `<div class="q">${fmt(q.q)}</div><div class="small">${recall ? '각 단계의 내용과 순서를 모두 맞히세요 (<b>정답이 아닌 보기도 섞여 있음</b>). ' : '단계를 올바른 순서로 배치하세요. '}칩을 누르면 다음 빈 칸에 들어갑니다. <b>끼워넣기:</b> 칩을 원하는 칸으로 끌거나(터치는 ⠿ 손잡이), 칸 번호를 누른 뒤 칩을 누르세요. 나머지는 밀립니다(빈 칸이 없으면 교체). 배치된 칩을 누르면 빠집니다.</div><div class="ord"><ol class="slots"></ol><div class="pool"></div></div><div class="hintbox small" hidden></div>`;
    },
    bind(q, el) {
      const root = $('.ord', el);
      root.addEventListener('click', e => {
        const o = q._o; if (el.dataset.done || e.timeStamp - o.dragEnd < 80) return;
        const chip = e.target.closest('.chip2'), slot = e.target.closest('.slot');
        let landed = -1;
        if (chip) {
          const k = +chip.dataset.k, at = o.slots.indexOf(k);
          if (o.arm !== null) { landed = o.arm; o.slots = QZ.orderPlace(o.slots, k, o.arm); o.arm = null; }
          else if (at >= 0) o.slots[at] = null;
          else { const i = o.slots.indexOf(null); if (i < 0) return; o.slots[i] = k; landed = i; }
        } else if (slot) { const i = +slot.dataset.i; o.arm = o.arm === i ? null : i; }
        else return;
        H.order.slide(q, el);
        if (landed >= 0) H.order.show(el, landed);
      });
      root.addEventListener('pointerdown', e => H.order.drag(q, el, e));
      H.order.draw(q, el);
    },
    show(el, i) { // keep the slot just filled from hiding behind the sticky pool
      const hidden = $(`.slot[data-i="${i}"]`, el).getBoundingClientRect().bottom + 8 - $('.pool', el).getBoundingClientRect().top;
      if (hidden > 0) window.scrollBy({ top: hidden, behavior: 'smooth' });
    },
    /* fly a floating chip to where `dest` sits, then show `dest` in its place */
    fly(node, dest) {
      const to = dest.getBoundingClientRect(), from = node.getBoundingClientRect();
      node.classList.add('ghost', 'landing'); node.classList.remove('drag');
      Object.assign(node.style, { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px' });
      if (!node.isConnected) document.body.appendChild(node);
      dest.style.visibility = 'hidden';
      const done = () => { node.remove(); dest.style.visibility = ''; };
      void node.offsetWidth; // commit the start position so the transition runs
      Object.assign(node.style, { left: to.left + 'px', top: to.top + 'px', width: to.width + 'px' });
      setTimeout(done, MOVE_MS + 40);
    },
    /* redraw, letting every chip glide from where it was to where it is now */
    slide(q, el) {
      const root = $('.ord', el); if (!root) return;
      const before = new Map($$('.chip2', root).map(c => [c.dataset.k, { r: c.getBoundingClientRect(), pooled: !!c.closest('.pool') }]));
      H.order.draw(q, el);
      if (calm()) return;
      $$('.chip2', root).forEach(c => {
        const was = before.get(c.dataset.k); if (!was) return;
        const now = c.getBoundingClientRect(), dx = was.r.left - now.left, dy = was.r.top - now.top;
        if (!dx && !dy) return;
        if (c.closest('.pool') && !was.pooled) { // the pool clips its children, so fly a copy in from outside
          const copy = c.cloneNode(true);
          Object.assign(copy.style, { position: 'fixed', left: was.r.left + 'px', top: was.r.top + 'px', width: was.r.width + 'px' });
          document.body.appendChild(copy); H.order.fly(copy, c);
          return;
        }
        c.classList.add('moving');
        c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: MOVE_MS, easing: EASE })
          .onfinish = () => c.classList.remove('moving');
      });
    },
    drag(q, el, e) {
      const o = q._o, chip = e.target.closest('.chip2');
      if (!chip || el.dataset.done || e.button > 0 || o.dragK !== null) return;
      if (e.pointerType === 'touch' && !e.target.closest('.grip')) return; // a swipe on the text still scrolls
      if (e.pointerType === 'mouse') e.preventDefault(); // no text selection while dragging
      const k = +chip.dataset.k, box = chip.getBoundingClientRect(), dx = e.clientX - box.left, dy = e.clientY - box.top;
      const root = $('.ord', el), pool = $('.pool', el), base = o.slots.slice();
      let x = e.clientX, y = e.clientY, ghost = null, raf = 0, shown = null, lastX = x, lastY = y + scrollY; // last retarget point
      const target = () => { // slot index, 'pool', null (outside), or undefined (a gap: keep the current preview)
        const t = document.elementFromPoint(x, y);
        if (!t || !root.contains(t)) return null;
        const hit = t.closest('.slot, .pool');
        return !hit ? undefined : hit === pool ? 'pool' : +hit.dataset.i;
      };
      const arrange = t => t === null ? base.slice() : t === 'pool' ? base.map(v => v === k ? null : v) : QZ.orderPlace(base, k, t);
      const preview = () => { // others make room as soon as the chip hovers a place
        const t = target();
        // small hysteresis: rows can change height while sliding, which must not make the target flicker
        if (t === undefined || t === shown || Math.hypot(x - lastX, y + scrollY - lastY) < 8) return;
        shown = t; lastX = x; lastY = y + scrollY; o.over = t; o.view = arrange(t); H.order.slide(q, el);
      };
      const scroll = () => { // auto-scroll near the top edge, or just above the pool / bottom edge
        const floor = Math.min(innerHeight, pool.getBoundingClientRect().top);
        const v = y < 60 ? -8 : (y > floor - 36 && y < floor ? 8 : 0);
        if (v) { window.scrollBy(0, v); preview(); }
        raf = requestAnimationFrame(scroll);
      };
      const move = ev => {
        if (ev.pointerId !== e.pointerId) return;
        x = ev.clientX; y = ev.clientY;
        if (!ghost) {
          if (Math.hypot(x - e.clientX, y - e.clientY) < 6 || el.dataset.done) return;
          // capture on the stable container: the chip itself is re-rendered while dragging
          try { root.setPointerCapture(e.pointerId); } catch (err) { /* synthetic events */ }
          ghost = chip.cloneNode(true); ghost.classList.add('ghost'); ghost.style.width = box.width + 'px';
          document.body.appendChild(ghost);
          pool.style.minHeight = pool.offsetHeight + 'px'; // keep the layout still while chips leave the pool
          root.classList.add('dragging'); // chips ignore hit tests, so sliding ones cannot steal the target
          o.dragK = k; o.arm = null; shown = base.includes(k) ? base.indexOf(k) : 'pool';
          o.view = base.slice(); H.order.draw(q, el); raf = requestAnimationFrame(scroll);
        }
        ev.preventDefault();
        ghost.style.left = (x - dx) + 'px'; ghost.style.top = (y - dy) + 'px'; preview();
      };
      const end = ev => {
        if (ev.pointerId !== e.pointerId) return;
        removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end);
        if (!ghost) return; // a plain tap: the click handler takes it
        cancelAnimationFrame(raf);
        o.dragEnd = ev.timeStamp; // swallow a click that comes with the end of a drag
        const t = ev.type !== 'pointerup' ? null : target() === undefined ? shown : target();
        pool.style.minHeight = ''; root.classList.remove('dragging');
        if (el.dataset.done) { ghost.remove(); return; } // checked mid-drag: leave the graded board alone
        o.slots = arrange(t); o.view = null; o.over = null; o.dragK = null; H.order.slide(q, el);
        const dest = $(`.chip2[data-k="${k}"]`, el);
        if (dest && !calm()) H.order.fly(ghost, dest); else ghost.remove();
      };
      addEventListener('pointermove', move, { passive: false }); addEventListener('pointerup', end); addEventListener('pointercancel', end);
    },
    draw(q, el) {
      const o = q._o, done = !!el.dataset.done, root = $('.ord', el); if (!root) return;
      const slots = o.view || o.slots, placed = new Set(slots.filter(k => k !== null));
      const chip = k => `<span class="chip2${o.dragK === k ? ' drag' : ''}" data-k="${k}">${done ? '' : '<span class="grip" aria-hidden="true">⠿</span>'}<span>${fmt(o.items[k].t)}</span></span>`;
      const tag = (k, i) => { const ci = o.items[k].ci; return !done || ci === i ? '' : `<span class="tag">${ci < 0 ? '오답 보기' : '정답 ' + (ci + 1) + '번'}</span>`; };
      root.classList.toggle('done', done);
      $('.slots', root).innerHTML = slots.map((k, i) => `<li class="slot${k === null ? '' : ' full'}${o.arm === i ? ' armed' : ''}${o.over === i ? ' over' : ''}" data-i="${i}"><button class="no" aria-label="${i + 1}번 칸에 끼워넣기"${done ? ' disabled' : ''}>${i + 1}</button>${k === null ? `<span class="ph">${o.arm === i ? '다음에 누르는 칩이 여기에' : ''}</span>` : chip(k) + tag(k, i)}</li>`).join('');
      $('.pool', root).innerHTML = o.items.map((it, k) => placed.has(k) ? '' : chip(k)).join('');
      $('.pool', root).classList.toggle('over', o.over === 'pool');
    },
    read: (q, el) => q._o.slots.slice(),
    restore(q, el, ans) { if (ans) { q._o.slots = ans.slice(); H.order.draw(q, el); } },
    grade(q, ans, hinted) {
      const r = QZ.gradeOrder(q._o.items, ans);
      return { res: r.ok ? (hinted ? 'hint' : 'ok') : r.res, pts: r.pts, oks: r.oks };
    },
    reveal(q, el, ans, g) {
      el.dataset.done = 1; Object.assign(q._o, { arm: null, view: null, over: null, dragK: null }); H.order.draw(q, el);
      $$('.slot', el).forEach((sl, i) => sl.classList.add(g.oks[i] ? 'ok' : 'bad'));
    },
    solution: q => `<b>정답 순서</b><ol class="sol">${q.steps.map(s => `<li>${fmt(s)}</li>`).join('')}</ol>${q.distract && q.distract.length ? `<div class="small">오답 보기: ${q.distract.map(fmt).join(' · ')}</div>` : ''}<div>${fmt(q.why || '')}</div>`,
    hint(q, el) { // first the written hint, then one more correct step per press
      const o = q._o, b = $('.hintbox', el);
      if (q.hint && b.hidden) { b.hidden = false; b.innerHTML = '💡 ' + fmt(q.hint); return; }
      const i = o.slots.findIndex((k, i) => k === null || o.items[k].ci !== i); if (i < 0) return;
      const k = o.items.findIndex(it => it.ci === i), at = o.slots.indexOf(k);
      if (at >= 0) o.slots[at] = null;
      o.slots[i] = k; o.arm = null; H.order.slide(q, el);
    },
  };

  /* ---- MATCH: draw lines between two columns ---- */
  H.match = {
    render(q) {
      const n = q.pairs.length, perm = shuffle([...Array(n).keys()]);
      q._m = { perm, conn: new Array(n).fill(null), sel: null };
      const L = q.pairs.map((p, i) => `<div class="mi"><span class="mt">${fmt(p[0])}</span><span class="dot" data-s="L" data-k="${i}" role="button" tabindex="0" aria-label="left ${i + 1}"></span></div>`).join('');
      const R = perm.map(k => `<div class="mi r"><span class="dot" data-s="R" data-k="${k}" role="button" tabindex="0" aria-label="right"></span><span class="mt">${fmt(q.pairs[k][1])}</span></div>`).join('');
      return `<div class="q">${fmt(q.q)}</div><div class="small">왼쪽 항목과 오른쪽 항목을 차례로 누르면 선이 그어집니다. 연결된 항목이나 선을 다시 누르면 지워집니다. (1:1 대응)</div><div class="match"><svg class="mlines" xmlns="http://www.w3.org/2000/svg"></svg><div class="mcols"><div class="mcol">${L}</div><div class="mcol">${R}</div></div></div><div class="hintbox small" hidden></div>`;
    },
    bind(q, el) {
      const m = q._m, box = $('.match', el);
      box.classList.add('live');
      const dot = (s, k) => $(`.dot[data-s="${s}"][data-k="${k}"]`, box);
      const redraw = () => H.match.lines(q, el);
      m.redraw = redraw;
      $$('.dot', box).forEach(d => {
        const act = () => {
          if (el.dataset.done) return;
          const s = d.dataset.s, k = +d.dataset.k;
          const cl = s === 'L' ? m.conn[k] !== null : m.conn.includes(k);
          if (m.sel && m.sel.s !== s) { // complete a line
            const l = s === 'L' ? k : m.sel.k, r = s === 'L' ? m.sel.k : k;
            const old = m.conn.indexOf(r); if (old >= 0) m.conn[old] = null;
            m.conn[l] = r; m.sel = null;
          } else if (m.sel && m.sel.s === s && m.sel.k === k) m.sel = null;
          else if (m.sel) m.sel = { s, k };
          else if (cl) { if (s === 'L') m.conn[k] = null; else m.conn[m.conn.indexOf(k)] = null; }
          else m.sel = { s, k };
          redraw();
        };
        d.closest('.mi').onclick = act; d.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); act(); } };
      });
      if (window.ResizeObserver) { m.ro = new ResizeObserver(redraw); m.ro.observe(box); }
      redraw();
    },
    lines(q, el, g) {
      const m = q._m, box = $('.match', el); if (!box) return;
      const svg = $('.mlines', box), br = box.getBoundingClientRect(), done = !!el.dataset.done;
      const ctr = (s, k) => { const r = $(`.dot[data-s="${s}"][data-k="${k}"]`, box).getBoundingClientRect(); return [r.left + r.width / 2 - br.left, r.top + r.height / 2 - br.top]; };
      let h = '';
      const line = (l, r, cls, id) => { const a = ctr('L', l), b = ctr('R', r); return `<line class="ml ${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" data-l="${l}"/>` + (id ? `<line class="mh" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" data-l="${l}"/>` : ''); };
      if (done) q.pairs.forEach((_, l) => { if (m.conn[l] !== l) h += line(l, l, 'miss'); });
      m.conn.forEach((r, l) => { if (r !== null) h += line(l, r, done ? (r === l ? 'ok' : 'bad') : '', !done); });
      svg.innerHTML = h;
      $$('.dot', box).forEach(d => {
        const s = d.dataset.s, k = +d.dataset.k;
        d.classList.toggle('sel', !!m.sel && m.sel.s === s && m.sel.k === k);
        d.classList.toggle('on', s === 'L' ? m.conn[k] !== null : m.conn.includes(k));
        d.closest('.mi').classList.toggle('sel', d.classList.contains('sel'));
      });
      if (!done) $$('.mh', svg).forEach(ln => ln.onclick = () => { m.conn[+ln.dataset.l] = null; m.sel = null; m.redraw(); });
    },
    read: (q, el) => q._m.conn.slice(),
    restore(q, el, ans) { if (ans) { q._m.conn = ans.slice(); H.match.lines(q, el); } },
    grade(q, ans) { const r = QZ.gradeMatch(ans, q.pairs.length); return { res: r.res, pts: r.pts, oks: r.oks }; },
    reveal(q, el, ans, g) { el.dataset.done = 1; q._m.sel = null; $('.match', el).classList.remove('live'); H.match.lines(q, el, g); },
    solution: q => `<b>정답 짝</b><ul class="sol">${q.pairs.map(p => `<li>${fmt(p[0])} → ${fmt(p[1])}</li>`).join('')}</ul><div>${fmt(q.why || '')}</div>`,
    hint(q, el) {
      const b = $('.hintbox', el); b.hidden = false;
      if (q.hint) { b.innerHTML = '💡 ' + fmt(q.hint); return; }
      const m = q._m, l = q.pairs.findIndex((_, i) => m.conn[i] !== i); if (l < 0) return;
      const old = m.conn.indexOf(l); if (old >= 0) m.conn[old] = null; m.conn[l] = l; m.sel = null; m.redraw();
    },
  };

  /* ---- SIM: state + several input fields ---- */
  H.sim = {
    render(q) {
      const st = q.state || {}; let s = '';
      if (st.text) s += `<div class="simtext">${fmt(st.text)}</div>`;
      if (st.code) s += `<pre><code>${esc(st.code)}</code></pre>`;
      if (st.table) s += `<div class="tblwrap"><table class="simtbl"><thead><tr>${st.table.head.map(h => `<th>${inl(h)}</th>`).join('')}</tr></thead><tbody>${st.table.rows.map(r => `<tr>${r.map(c => `<td>${inl(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      const f = q.fields.map((f, i) => `<div class="simf"><label for="sf${i}">${inl(f.label)}</label><input class="line simin" id="sf${i}" data-i="${i}" autocomplete="off" data-protonpass-ignore="true" data-1p-ignore data-lpignore="true" data-bwignore="true" autocapitalize="off" spellcheck="false" placeholder="${f.kind === 'num' ? 'number (0x.. accepted)' : 'value'}">${f.unit ? `<span class="small">${esc(f.unit)}</span>` : ''}<span class="mk2"></span></div>`).join('');
      return `<div class="q">${fmt(q.q)}</div>${q.tag ? '<div class="small">Type: ' + esc(q.tag) + ' (values change every time)</div>' : ''}${s}<div class="simfs">${f}</div><div class="hintbox small" hidden></div>`;
    },
    bind(q, el) {
      const ins = $$('input.simin', el);
      ins.forEach((i, k) => i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (k < ins.length - 1) ins[k + 1].focus(); else checkNow(); } });
      if (ins[0]) ins[0].focus({ preventScroll: true });
    },
    read: (q, el) => $$('input.simin', el).map(i => i.value),
    restore: (q, el, ans) => $$('input.simin', el).forEach((i, k) => { i.value = (ans && ans[k]) || ''; }),
    grade(q, ans, hinted) { const r = QZ.gradeSim(q, ans); return { res: r.ok ? (hinted ? 'hint' : 'ok') : r.res, pts: r.pts, oks: r.oks }; },
    reveal(q, el, ans, g) {
      $$('input.simin', el).forEach((i, k) => { i.classList.add(g.oks[k] ? 'ok' : 'bad'); i.readOnly = true; const m = $$('.mk2', el)[k]; m.textContent = g.oks[k] ? '✓' : '✗ ' + QZ.fmtAns(q.fields[k]); m.className = 'mk2 ' + (g.oks[k] ? 'ok' : 'bad'); });
    },
    solution: q => `<b>정답</b><ul class="sol">${q.fields.map(f => `<li>${inl(f.label)}: <b>${esc(QZ.fmtAns(f))}</b></li>`).join('')}</ul>${stepsBox(q.steps)}`,
    hint(q, el) { if (!q.hint) return; const b = $('.hintbox', el); b.hidden = false; b.innerHTML = '💡 ' + fmt(q.hint); },
  };

  const hOf = q => H[typeOf(q)];

  /* ---------- card building (shared by practice + exam) ---------- */
  function metaHTML(q) {
    const st = statusOf(q.id), bits = [`<span class="pill">${esc(LEC[q.lec] || '')}</span>`, `<span class="pill">${TYPE[typeOf(q)]}</span>`];
    if (q.topic) bits.push(`<span>${esc(q.topic)}</span>`);
    if (q.lab) bits.push('<span class="pill lab">KeOS quiz</span>');
    if (q.official) bits.push('<span class="pill lab">official sample</span>');
    bits.push(`<span class="pill ${st}">${st}</span>`);
    return `<div class="meta">${bits.join('')}</div>`;
  }
  const refHTML = q => q.ref ? `<div class="ref">📖 ${esc(q.ref)}</div>` : '';
  const head = res => ({ ok: ['ok', '✓ 정답'], wrong: ['bad', '✗ 오답'], partial: ['part', '△ 부분 정답'], hint: ['part', '△ 힌트를 사용함 (약점으로 기록)'] }[res] || ['part', '']);

  /* ---------- views ---------- */
  /* 메인 = 세션 설정 화면 (HSS39921·HSS20186 퀴즈와 같은 구성). 선택이 없으면 전체. */
  const F = { lecs: new Set(), types: new Set(), lab: false, status: 'all' };
  const E = { lecs: new Set(), tf: 10, mcq: 6, calc: 3, short: 3, min: 60 };
  let view = 'home', S = null, X = null, timer = null;

  const TABS = { home: 'nHome', practice: 'nHome', exam: 'nExam', dash: 'nDash' };
  function setNav(v) { view = v; $$('nav button').forEach(b => b.classList.toggle('on', b.id === TABS[v])); }
  const examRunning = () => !!X && !X.done;
  const goTo = go => () => { if (examRunning() && !confirm('모의고사를 중단할까요? 작성한 답은 사라집니다.')) return; X = null; go(); };
  $('#nHome').onclick = goTo(() => home());
  $('#nExam').onclick = goTo(() => examSetup());
  $('#nDash').onclick = goTo(() => dash());
  addEventListener('beforeunload', e => { if (examRunning()) { e.preventDefault(); e.returnValue = ''; } });

  const STATUS = [['all', '전체'], ['due', '복습·새 문제'], ['new', '안 푼 것'], ['weak', '약점'], ['notm', '외움 제외'], ['mastered', '외운 것']];
  const LENS = [[9999, '전부'], [10, '10'], [20, '20'], [50, '50']];
  const ORDERS = [['rand', '무작위'], ['smart', '약점 우선']];
  const opt = () => (P.settings = Object.assign({ len: 9999, order: 'rand' }, P.settings));
  const LECS = Object.keys(LEC).map(Number);
  /* 종류 목록 순서. 서술(short)은 모의고사 전용이라 없다. */
  const KINDS = ['calc', 'sim', 'order', 'match', 'cloze', 'tf', 'mcq'];
  const HANDS = ['calc', 'sim'];
  const handsOn = () => F.types.size === HANDS.length && HANDS.every(k => F.types.has(k));
  const inScope = q => (!F.lab || q.lab) && (!F.lecs.size || F.lecs.has(q.lec)) && (!F.types.size || F.types.has(typeOf(q)));
  function inStatus(q, v) {
    const st = statusOf(q.id);
    return v === 'all' || (v === 'notm' ? st !== 'mastered' : v === 'due' ? st === 'new' || isDue(q.id) : st === v);
  }
  const matches = () => active().filter(q => inScope(q) && inStatus(q, F.status));
  function scopeLabel() {
    const p = [];
    if (F.lab) p.push('KeOS quiz');
    if (F.lecs.size) p.push([...F.lecs].sort((a, b) => a - b).map(l => 'L' + l).join(', '));
    if (F.types.size) p.push(KINDS.filter(k => F.types.has(k)).map(k => TYPE[k]).join(', '));
    if (F.status !== 'all') p.push(STATUS.find(v => v[0] === F.status)[1]);
    return p.join(' · ') || '전체';
  }

  function tally(list) { const t = { mastered: 0, learning: 0, weak: 0, new: 0, total: list.length }; list.forEach(q => t[statusOf(q.id)]++); t.done = t.total - t.new; return t; }
  function barHTML(t) { const p = k => (t.total ? t[k] / t.total * 100 : 0).toFixed(2) + '%'; return `<span class="bar"><i class="m" style="width:${p('mastered')}"></i><i class="l" style="width:${p('learning')}"></i><i class="w" style="width:${p('weak')}"></i></span>`; }

  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '–';
  const attempts = list => list.reduce((a, q) => { const s = P.items[q.id]; if (s) { a[0] += s.c; a[1] += s.n; } return a; }, [0, 0]);
  function resumeHTML() {
    const s = savedSession(); if (!s) return '';
    const first = s.res.filter(r => !r.retry), ok = first.filter(r => r.res === 'ok').length, retries = s.queue.slice(s.i).filter(it => it.retry).length;
    return `<div class="resume"><div class="info"><b>풀던 문제 · ${esc(s.label)}</b><div class="small">${first.length} / ${s.total}문제 · 정답률 ${pct(ok, first.length)}${retries ? ` · 남은 재도전 ${retries}` : ''}</div><div class="prog"><div style="width:${first.length / s.total * 100}%"></div></div></div><button class="primary" id="resume">▶ 이어 풀기</button><button class="link" id="drop">버리기</button></div>`;
  }
  function chips(group, list, cur) {
    return list.map(([v, l]) => `<button class="chip${v === cur ? ' on' : ''}" aria-pressed="${v === cur}" data-f="${group}:${v}" data-v="${v}">${l}</button>`).join('');
  }
  function bindChips(host, fn) { $$(host + ' button').forEach(b => b.onclick = () => { fn(b.dataset.v); home(true); }); }

  function home(keep) {
    stopTimer(); S = null; setNav('home');
    const focused = keep && document.activeElement ? document.activeElement.dataset.f : null;
    const unfolded = keep && $('details.more') && $('details.more').open, y = window.scrollY;
    const all = active(), t = tally(all), a = attempts(all), o = opt();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const th = P.hist.filter(h => h[0] >= today.getTime()), tc = th.reduce((n, h) => n + h[1], 0);
    const lab = tally(all.filter(q => q.lab)), scoped = all.filter(inScope);
    const rows = LECS.map(l => {
      const list = all.filter(q => q.lec === l), tt = tally(list), acc = attempts(list), on = F.lecs.has(l);
      return `<button type="button" class="lr${on ? ' on' : ''}" aria-pressed="${on}" data-l="${l}" data-f="lec:${l}"><span class="ck"></span><span class="key">L${l}</span><span class="nm">${esc(LEC[l].replace(/^L\d+\s*/, ''))}</span>${barHTML(tt)}<span class="num">${tt.done}/${tt.total}</span><span class="acc">${pct(acc[0], acc[1])}</span></button>`;
    }).join('');
    const kinds = KINDS.map(k => {
      const list = all.filter(q => typeOf(q) === k); if (!list.length) return '';
      const tt = tally(list), acc = attempts(list), on = F.types.has(k);
      return `<button type="button" class="lr${on ? ' on' : ''}" aria-pressed="${on}" data-k="${k}" data-f="kind:${k}"><span class="ck"></span><span class="nm wide">${TYPE[k]}</span>${barHTML(tt)}<span class="num">${tt.done}/${tt.total}</span><span class="acc">${pct(acc[0], acc[1])}</span></button>`;
    }).join('');
    const hands = tally(all.filter(q => HANDS.includes(typeOf(q))));
    const m = matches(), n = Math.min(m.length, o.len);
    app.innerHTML = `
      <div class="grid4">
        <div class="kpi"><span>진행률</span><b>${t.total ? Math.floor(t.done / t.total * 100) : 0}%</b><em>${t.done} / ${t.total}문제 풀어봄</em></div>
        <div class="kpi"><span>정답률</span><b>${pct(a[0], a[1])}</b><em>${th.length ? `오늘 ${pct(tc, th.length)} (${th.length}회)` : '오늘 푼 문제 없음'}</em></div>
        <div class="kpi ok"><span>외운 문제</span><b>${t.mastered}</b><em>2회 연속 정답</em></div>
        <div class="kpi weak"><span>약점</span><b>${t.weak}</b><em>마지막에 틀림·힌트</em></div>
      </div>
      ${barHTML(t)}<div class="legend"><span><i class="m"></i>외움 ${t.mastered}</span><span><i class="l"></i>익히는 중 ${t.learning}</span><span><i class="w"></i>약점 ${t.weak}</span><span><i></i>안 푼 것 ${t.new}</span></div>
      ${resumeHTML()}
      <h2>무엇을 풀까</h2>
      <div class="picks" id="fSet"><button class="chip${F.lab ? ' on' : ''}" aria-pressed="${F.lab}" data-f="set:lab">KeOS quiz ${lab.total}제<em>${lab.done}/${lab.total} 풀어봄 · 외움 ${lab.mastered}</em></button><button class="chip${handsOn() ? ' on' : ''}" aria-pressed="${handsOn()}" data-f="set:hands">계산·시뮬레이션 ${hands.total}제<em>${hands.done}/${hands.total} 풀어봄 · 외움 ${hands.mastered}</em></button></div>
      <div class="picks" id="fStatus">${chips('st', STATUS.map(([v, l]) => [v, `${l}<em>${scoped.filter(q => inStatus(q, v)).length}</em>`]), F.status)}</div>
      <div class="h-head"><h2>강의<small>눌러서 선택 · 선택이 없으면 전체</small></h2><button class="link" id="clrLec"${F.lecs.size ? '' : ' hidden'}>선택 해제</button></div>
      <div class="rows"><div class="lr head"><span class="hn">강의</span><span class="hp">진행</span><span class="acc">정답률</span></div>${rows}</div>
      <div class="h-head"><h2>종류<small>눌러서 선택 · 선택이 없으면 전체</small></h2><button class="link" id="clrKind"${F.types.size ? '' : ' hidden'}>선택 해제</button></div>
      <div class="rows"><div class="lr head"><span class="hn">종류</span><span class="hp">진행</span><span class="acc">정답률</span></div>${kinds}</div>
      <details class="more"${unfolded ? ' open' : ''}><summary>옵션 — 문제 수 ${o.len === 9999 ? '전부' : o.len} · ${ORDERS.find(v => v[0] === o.order)[1]}</summary>
        <div class="h-opt"><b>문제 수</b><span class="picks" id="fLen">${chips('len', LENS, o.len)}</span></div>
        <div class="h-opt"><b>순서</b><span class="picks" id="fOrd">${chips('ord', ORDERS, o.order)}</span></div>
      </details>
      <p class="small">틀린 문제는 세션 끝에 한 번 더 · 힌트를 쓰면 약점으로 기록 · <b>Enter</b> 확인/다음 · <b>T / F</b>, <b>1–9 / a–i</b> 선택</p>
      <div class="startbar"><div id="matchInfo"><b>${n}문제</b><span>${esc(scopeLabel())}${n < m.length ? ` · ${m.length}개 중 ${o.order === 'smart' ? '약점 우선' : '무작위'}` : ''}</span></div><button class="primary go" id="start"${n ? '' : ' disabled'}>${savedSession() ? '새로 시작' : '시작'}</button></div>`;
    $('[data-f="set:lab"]').onclick = () => { F.lab = !F.lab; home(true); };
    $('[data-f="set:hands"]').onclick = () => { const on = handsOn(); F.types.clear(); if (!on) HANDS.forEach(k => F.types.add(k)); home(true); };
    $$('.lr[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; F.types.has(k) ? F.types.delete(k) : F.types.add(k); home(true); });
    $('#clrKind').onclick = () => { F.types.clear(); home(true); };
    bindChips('#fStatus', v => { F.status = v; });
    bindChips('#fLen', v => { opt().len = +v; saveP(); });
    bindChips('#fOrd', v => { opt().order = v; saveP(); });
    $$('.lr[data-l]').forEach(b => b.onclick = () => { const l = +b.dataset.l; F.lecs.has(l) ? F.lecs.delete(l) : F.lecs.add(l); home(true); });
    $('#clrLec').onclick = () => { F.lecs.clear(); home(true); };
    $('#start').onclick = () => startSession(matches(), scopeLabel());
    bindResume(home);
    if (keep) { window.scrollTo(0, y); const el = focused && $(`[data-f="${focused}"]`); if (el) el.focus({ preventScroll: true }); }
    else window.scrollTo(0, 0);
  }
  function bindResume(redraw) {
    if (!$('#resume')) return;
    $('#resume').onclick = resumePractice;
    $('#drop').onclick = () => { if (confirm('풀던 세션을 버릴까요? 문제별 기록은 남습니다.')) { delete P.session; saveP(); redraw(); } };
  }

  function dash() {
    stopTimer(); S = null; setNav('dash');
    const nArch = Object.keys(P.archive).length;
    const weak = active().filter(q => statusOf(q.id) === 'weak').sort((a, b) => P.items[b.id].ts - P.items[a.id].ts);
    app.innerHTML = `
      <div class="h-head"><h2>약점 목록 (${weak.length})</h2><button class="primary" id="dWeak"${weak.length ? '' : ' disabled'}>약점 복습 시작</button></div>
      <div class="card">${weak.map(q => { const s = P.items[q.id]; return `<div class="weak-item">${fmt(plain(q))}${q.t === 'gen' ? '' : `<div class="a">→ ${fmt(ansPlain(q))}</div>`}<div class="small">${esc(LEC[q.lec])} · ${TYPE[typeOf(q)]} · ${s.c}/${s.n} 정답</div></div>`; }).join('') || '<div class="small">아직 약점이 없습니다.</div>'}</div>
      <h2>데이터</h2>
      <div class="ctl"><button id="exp">내보내기 (JSON)</button><button id="imp">가져오기</button><button id="arch">제외한 문제 (${nArch})</button><button id="rst">전체 초기화</button><button id="thm">테마 전환</button></div>
      <div class="small" style="margin-top:8px">진행 상황은 이 브라우저의 localStorage에만 저장됩니다. 기기를 바꾸려면 내보내기/가져오기를 쓰세요.</div>`;
    $('#dWeak').onclick = () => startSession(weak, '약점');
    $('#exp').onclick = () => { const b = new Blob([JSON.stringify(P)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'cs330-quiz-progress.json'; a.click(); };
    $('#imp').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/json'; i.onchange = () => { const f = i.files[0]; if (!f) return; f.text().then(txt => { try { const o = JSON.parse(txt); if (!o.items) throw 0; P = Object.assign({ v: 1, items: {}, hist: [], archive: {} }, o); P.archive = P.archive || {}; saveP(); dash(); } catch (e) { alert('올바른 진행 상황 파일이 아닙니다.'); } }); }; i.click(); };
    $('#arch').onclick = archiveView;
    $('#rst').onclick = () => { if (confirm('모든 진행 상황을 지울까요?')) { P = { v: 1, items: {}, hist: [], archive: {}, settings: P.settings }; saveP(); dash(); } };
    $('#thm').onclick = () => { const r = document.documentElement, cur = r.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'); r.dataset.theme = cur === 'dark' ? 'light' : 'dark'; try { localStorage.setItem(LS_THM, r.dataset.theme); } catch (e) { /* ignore */ } };
    window.scrollTo(0, 0);
  }
  try { const th = (localStorage.getItem(LS_THM) || localStorage.getItem('cs330quiz.theme')); if (th) document.documentElement.dataset.theme = th; } catch (e) { /* ignore */ }

  function archiveView() {
    stopTimer(); setNav('dash');
    const list = QZ.bank.filter(q => P.archive[q.id]);
    app.innerHTML = `<div class="card"><b>제외한 문제 ${list.length}개</b> <span class="small">— 연습·모의고사에 나오지 않습니다. 되돌리려면 복원을 누르세요.</span></div>` +
      (list.map(q => `<div class="card" data-id="${esc(q.id)}"><div class="meta"><span class="pill">${esc(LEC[q.lec] || '')}</span><span class="pill">${TYPE[typeOf(q)]}</span></div><div class="q">${fmt(plain(q))}</div><div class="ctl"><button class="rs">복원</button></div></div>`).join('') || '<div class="small">제외한 문제가 없습니다.</div>') +
      '<div class="ctl"><button id="hm">⟵ 기록</button></div>';
    $$('.card[data-id] .rs').forEach(b => b.onclick = () => { delete P.archive[b.closest('.card').dataset.id]; saveP(); archiveView(); });
    $('#hm').onclick = dash;
  }

  function chipRow(label, opts, setOrVal, onPick, multi = true) {
    const on = v => multi ? setOrVal.has(v) : setOrVal === v;
    return `<div class="row"><span class="lbl">${label}</span>${opts.map(([v, l]) => `<button class="chip${on(v) ? ' on' : ''}" data-v="${esc(v)}">${esc(l)}</button>`).join('')}</div>`;
  }
  /* ----- practice session ----- */
  const WEIGHT = { weak: 0, new: 1, learning: 2, mastered: 3 };
  /* the running session lives in the progress record, so reloads and nav clicks do not lose it */
  function persist() {
    if (!S) return;
    const c = S.cur, skip = c && c.answered && S.queue[S.i] === c.it ? 1 : 0;
    P.session = { q: S.queue.map(it => [it.q.id, it.retry ? 1 : 0]), i: S.i + skip, res: S.res.map(r => [r.q.id, r.res, r.retry ? 1 : 0]), label: S.label };
    saveP();
  }
  function savedSession() {
    const s = P.session; if (!s || !Array.isArray(s.q) || !s.res.length) return null;
    const live = new Map(active().map(q => [q.id, q])), any = new Map(QZ.bank.map(q => [q.id, q]));
    const queue = []; let i = 0;
    s.q.forEach(([id, retry], k) => { const q = live.get(id); if (!q) return; queue.push({ q, retry: !!retry }); if (k < s.i) i++; });
    if (i >= queue.length) return null;
    const res = s.res.filter(([id]) => any.has(id)).map(([id, r, retry]) => ({ q: any.get(id), res: r, retry: !!retry, ans: null }));
    return { queue, i, res, total: queue.filter(it => !it.retry).length, label: s.label || '전체' };
  }
  function resumePractice() { const s = savedSession(); if (!s) return home(); S = s; setNav('practice'); nextCard(); }
  function startSession(pool, label) {
    if (!pool.length) return;
    if (savedSession() && !confirm('풀던 세션이 있습니다. 버리고 새로 시작할까요?')) return;
    // each question appears once per session (generators get a fresh instance; wrong ones return via retry)
    const o = opt();
    let list = shuffle(pool);
    if (o.order === 'smart') list.sort((a, b) => WEIGHT[statusOf(a.id)] - WEIGHT[statusOf(b.id)]);
    list = list.slice(0, o.len);
    delete P.session;
    S = { queue: list.map(q => ({ q, retry: false })), i: 0, res: [], total: list.length, label };
    setNav('practice'); nextCard();
  }
  function statHTML() {
    const it = S.queue[S.i], total = S.queue.filter(x => !x.retry).length;
    const first = S.res.filter(r => !r.retry), ok = first.filter(r => r.res === 'ok').length;
    return `<span>${esc(S.label)} · ${it.retry ? `재도전 · 남은 ${S.queue.length - S.i}` : `${S.i + 1} / ${total}`}</span><span>✓ ${ok} · ✗ ${first.length - ok} · 정답률 ${pct(ok, first.length)}</span>`;
  }
  function nextCard() {
    if (S.i >= S.queue.length) return summary();
    const it = S.queue[S.i], q = instOf(it.q), h = hOf(q);
    S.cur = { q, it, answered: false, hinted: false, ans: null, hintLv: [] };
    persist();
    app.innerHTML = `
      <div class="stat" id="stat">${statHTML()}</div>
      <div class="prog"><div style="width:${S.i / S.queue.length * 100}%"></div></div>
      <div class="card" id="card">${metaHTML(q)}<div id="body">${h.render(q)}</div><div id="fb"></div><div class="ctl" id="ctl"></div></div>
      <div class="ctl"><button id="pause">⟵ 메인 (이어 풀기 가능)</button><button id="quit">세션 끝내기</button></div>`;
    $('#pause').onclick = () => home();
    $('#quit').onclick = () => {
      if (!S.res.length) { delete P.session; saveP(); return home(); }
      if (confirm('세션을 끝내고 결과를 볼까요?')) summary();
    };
    window.scrollTo(0, 0);
    bindCard(q);
  }
  function setCtl(html) { $('#ctl').innerHTML = html; }
  function bindCard(q) {
    const c = S.cur, body = $('#body'), t = typeOf(q);
    if (t === 'cloze') {
      setCtl('<button class="primary" id="chk">확인</button><button id="hint">힌트</button><button id="giv">모르겠음</button>');
      $('#chk').onclick = checkNow; $('#hint').onclick = () => { c.hinted = true; $$('input.blank', body).forEach((inp, k) => { const alts = q._p.blanks[k]; if (!QZ.blankOK(inp.value, alts)) { c.hintLv[k] = (c.hintLv[k] || 0) + 1; inp.value = primary(alts).slice(0, c.hintLv[k]); } }); };
      $('#giv').onclick = () => { $$('input.blank', body).forEach((inp, k) => { inp.value = ''; }); checkNow(true); };
      $$('input.blank', body).forEach(i => i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); const all = $$('input.blank', body), ix = all.indexOf(i); if (ix < all.length - 1 && !all[ix + 1].value) all[ix + 1].focus(); else checkNow(); } });
      const f = $('input.blank', body); if (f) f.focus({ preventScroll: true });
    } else if (t === 'tf') {
      setCtl('');
      $$('.tfb', body).forEach(b => b.onclick = () => { $$('.tfb', body).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); checkNow(); });
    } else if (t === 'mcq') {
      setCtl('<button class="primary" id="chk">확인</button>');
      $$('.opt', body).forEach(b => b.onclick = () => b.classList.toggle('sel')); $('#chk').onclick = checkNow;
    } else if (t === 'calc') {
      setCtl('<button class="primary" id="chk">확인</button><button id="giv">모르겠음</button>');
      $('#chk').onclick = checkNow; $('#giv').onclick = () => { $('input.line', body).value = ''; checkNow(true); };
      const inp = $('input.line', body); inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); checkNow(); } }; inp.focus({ preventScroll: true });
    } else if (t === 'order' || t === 'match' || t === 'sim') {
      const hh = H[t].hint && (t === 'order' || q.hint);
      setCtl('<button class="primary" id="chk">확인</button>' + (hh ? '<button id="hint">힌트</button>' : '') + '<button id="giv">모르겠음</button>');
      $('#chk').onclick = () => checkNow();
      if (hh) $('#hint').onclick = () => { c.hinted = true; H[t].hint(q, body); };
      $('#giv').onclick = () => { if (t === 'order') q._o.slots.fill(null); else if (t === 'match') q._m.conn.fill(null); else $$('input.simin', body).forEach(i => { i.value = ''; }); checkNow(true); };
      if (H[t].bind) H[t].bind(q, body);
    } else {
      setCtl('<button class="primary" id="chk">모범 답안 보기</button>'); $('#chk').onclick = checkNow;
      $('textarea', body).focus();
    }
  }
  function checkNow(giveUp) {
    const c = S.cur; if (c.answered) return;
    const q = c.q, h = hOf(q), body = $('#body'), t = typeOf(q);
    const ans = h.read(q, body);
    if (t === 'tf' && ans === null) return;
    if (t === 'calc' && !giveUp && !String(ans).trim()) return;
    if (t === 'order' && !giveUp && ans.every(k => k === null)) return;
    if (t === 'match' && !giveUp && ans.every(k => k === null)) return;
    if (t === 'sim' && !giveUp && ans.every(v => !String(v).trim())) return;
    c.answered = true; c.ans = ans;
    if (t === 'short') return shortFlow(q, ans);
    const g = h.grade(q, ans, c.hinted); c.g = g; h.reveal(q, body, ans, g);
    finishCard(q, g.res, h.solution(q, ans, g));
  }
  function shortFlow(q, ans) {
    const body = $('#body'); H.short.reveal(q, body);
    $('#fb').innerHTML = `<div class="fb part"><div class="h">모범 답안</div>${H.short.solution(q, ans, null, { uid: 0 })}${refHTML(q)}</div>`;
    setCtl('<button class="primary" id="done">채점 완료</button>');
    $('#done').onclick = () => { const ks = $$('.key', $('#fb')), ratio = ks.length ? ks.filter(k => k.checked).length / ks.length : 0; const res = QZ.shortResult(ratio); ks.forEach(k => k.disabled = true); finishCard(q, res, null, true); };
  }
  function finishCard(q, res, solHTML, keepFb) {
    const c = S.cur, [cls, title] = head(res);
    if (!keepFb) $('#fb').innerHTML = `<div class="fb ${cls}"><div class="h">${title}</div>${solHTML}${refHTML(q)}</div>`;
    else { const f = $('#fb .fb'); f.className = 'fb ' + cls; $('.h', f).textContent = title + ' — 모범 답안'; }
    const prev = record(q.id, res === 'partial' ? 'hint' : res);
    const entry = { q, res, ans: c.ans, retry: c.it.retry }; S.res.push(entry);
    c.retryEntry = (res === 'wrong' || res === 'partial') && !c.it.retry ? { q: c.it.q, retry: true } : null; // partial (△) also comes back
    if (c.retryEntry) S.queue.push(c.retryEntry);
    setCtl('<button class="primary" id="next">다음 (Enter)</button>' + (res !== 'ok' ? '<button id="mark">맞음으로 처리</button>' : '') + `<button id="excl">${P.archive[q.id] ? '제외 취소' : '시험에 안 나옴 (제외)'}</button>`);
    $('#next').onclick = () => { S.i++; nextCard(); }; $('#next').focus({ preventScroll: true });
    const sync = () => { $('#stat').innerHTML = statHTML(); persist(); };
    sync(); revealFeedback();
    const mark = $('#mark');
    if (mark) mark.onclick = () => { // typo / synonym: count it as correct
      undoRecord(q.id, prev); record(q.id, 'ok'); entry.res = 'ok';
      if (c.retryEntry) { const k = S.queue.indexOf(c.retryEntry); if (k >= 0) S.queue.splice(k, 1); c.retryEntry = null; } // not pop(): 제외 may have already removed it
      const f = $('#fb .fb'); f.className = 'fb ok'; $('.h', f).textContent = '✓ 맞음으로 처리됨'; mark.remove(); sync();
    };
    $('#excl').onclick = () => { // not on the exam: drop from all pools
      const on = toggleArchive(q.id); $('#excl').textContent = on ? '제외 취소' : '시험에 안 나옴 (제외)';
      if (on) S.queue = S.queue.filter((it, k) => k <= S.i || it.q.id !== q.id);
      sync();
    };
  }
  function revealFeedback() {
    const r = $('#fb').getBoundingClientRect(), hidden = r.bottom + 70 - innerHeight, room = r.top - innerHeight * 0.4;
    if (hidden > 0 && room > 0) window.scrollBy({ top: Math.min(hidden, room), behavior: 'smooth' });
  }
  function plain(q) {
    if (q.t === 'cloze') { QZ.parseCloze(q.text); H.cloze.prep(q); return q._p.parts.map(p => p.t !== undefined ? p.t : '____').join(''); }
    if (q.t === 'gen') return `[${QZ.GEN_LABEL[q.gen]}]`;
    return q.q;
  }
  function ansPlain(q) {
    if (q.t === 'cloze') return q._p.blanks.map(b => b[0]).join(' · ');
    if (q.t === 'tf') return q.a ? 'True' : 'False';
    if (q.t === 'mcq') return q.ansIdx.map(i => String.fromCharCode(97 + i)).join(',');
    if (q.t === 'short') return q.model;
    if (q.t === 'order') return q.steps.join(' → ');
    if (q.t === 'match') return q.pairs.map(p => p[0] + ' ↔ ' + p[1]).join('; ');
    if (q.t === 'sim') return q.fields.map(f => f.label + ' = ' + QZ.fmtAns(f)).join('; ');
    return '';
  }
  function summary() {
    const first = S.res.filter(r => !r.retry), ok = first.filter(r => r.res === 'ok').length, n = first.length;
    const again = S.res.filter(r => r.retry), againOK = again.filter(r => r.res === 'ok').length;
    const bad = S.res.filter(r => r.res !== 'ok'), uniq = [...new Map(bad.map(r => [r.q.id, r])).values()];
    delete P.session; saveP();
    app.innerHTML = `
      <div class="card" style="text-align:center"><b>Session complete</b><div class="score">${ok} / ${n}</div><div class="small">정답률 ${pct(ok, n)} · 첫 시도 기준 · 힌트 사용은 오답으로 집계${again.length ? ` · 재도전 ${againOK} / ${again.length} 정답` : ''}</div></div>
      ${uniq.length ? `<div class="sec">다시 볼 문제 ${uniq.length}</div>` + uniq.map(r => `<div class="card"><div class="meta"><span class="pill">${esc(LEC[r.q.lec])}</span><span class="pill">${TYPE[typeOf(r.q)]}</span></div><div class="q">${fmt(plain(r.q))}</div>${r.q.t === 'gen' ? '' : `<div class="small">정답: ${fmt(ansPlain(r.q))}</div>`}</div>`).join('') : '<div class="card">전부 맞혔습니다 👏</div>'}
      <div class="ctl"><button class="primary" id="again"${uniq.length ? '' : ' disabled'}>틀린 것만 다시</button><button id="hm">메인으로</button><button id="toDash">기록</button></div>`;
    const ids = new Set(uniq.map(r => r.q.id));
    $('#again').onclick = () => startSession(active().filter(q => ids.has(q.id)), '틀린 것 다시');
    $('#hm').onclick = () => home(); $('#toDash').onclick = dash; S = null;
    window.scrollTo(0, 0);
  }

  document.addEventListener('keydown', e => {
    if (view === 'practice' && S && S.cur) {
      const c = S.cur, tag = (e.target.tagName || '').toLowerCase();
      if (e.key === 'Enter' && e.repeat) { e.preventDefault(); return; } // held key must not skip the result
      if (e.key === 'Enter' && c.answered && tag !== 'textarea' && tag !== 'button') { const n = $('#next'); if (n) { e.preventDefault(); n.click(); } return; }
      if (c.answered || tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = typeOf(c.q);
      if (t === 'tf' && /^[tf]$/i.test(e.key)) $(`.tfb[data-v="${e.key.toLowerCase() === 't' ? 1 : 0}"]`).click();
      if (t === 'mcq' && /^[1-9a-i]$/i.test(e.key)) { const k = /\d/.test(e.key) ? +e.key - 1 : e.key.toLowerCase().charCodeAt(0) - 97, b = $(`.opt[data-k="${k}"]`); if (b) b.click(); }
      // preventDefault: checkNow moves focus to #next, and the same Enter's default action would otherwise click it
      if ((t === 'mcq' || t === 'order' || t === 'match') && e.key === 'Enter') { e.preventDefault(); checkNow(); }
    }
  });

  /* ---------- mock exam ---------- */
  const pad = n => String(n).padStart(2, '0');
  const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
  function examSetup() {
    stopTimer(); setNav('exam'); X = null;
    const drawn = () => {
      const lecs = E.lecs.size ? E.lecs : new Set(Object.keys(LEC).map(Number)), pool = activeAll().filter(q => lecs.has(q.lec));
      const c = k => pool.filter(q => typeOf(q) === k).length;
      app.innerHTML = `
        <div class="card"><b>모의고사</b> <span class="small">— 공식 샘플 형식: A) True/False  B) Select-all  C) Short answer·계산. 제출 전에는 정답/해설이 나오지 않습니다. 샘플은 "실제 시험보다 쉽고 출제 분포를 나타내지 않는다"고 명시돼 있으니, 개념을 <i>이유까지</i> 설명하고 숫자를 직접 계산할 수 있어야 합니다.</span></div>
        <div id="eLecs">${chipRow('범위', Object.entries(LEC).map(([k, v]) => [+k, v.split(' ')[0]]), E.lecs, 0)}</div>
        <div class="small">아무것도 선택하지 않으면 전체 범위</div>
        <div class="row" style="margin-top:12px"><span class="lbl">A T/F</span><input class="line" id="eTf" type="number" min="0" max="40" value="${E.tf}" style="width:90px"><span class="small">(문제 풀 ${c('tf')})</span></div>
        <div class="row"><span class="lbl">B 복수선택</span><input class="line" id="eMcq" type="number" min="0" max="30" value="${E.mcq}" style="width:90px"><span class="small">(풀 ${c('mcq')})</span></div>
        <div class="row"><span class="lbl">C 계산</span><input class="line" id="eCalc" type="number" min="0" max="20" value="${E.calc}" style="width:90px"><span class="small">(풀 ${c('calc')})</span></div>
        <div class="row"><span class="lbl">C 서술</span><input class="line" id="eShort" type="number" min="0" max="20" value="${E.short}" style="width:90px"><span class="small">(풀 ${c('short')})</span></div>
        <div class="row"><span class="lbl">시간(분)</span><input class="line" id="eMin" type="number" min="0" max="240" value="${E.min}" style="width:90px"><span class="small">0 = 제한 없음</span></div>
        <div class="ctl"><button class="primary" id="eStart">시작</button></div>`;
      $$('#eLecs button').forEach(b => b.onclick = () => { const v = +b.dataset.v; E.lecs.has(v) ? E.lecs.delete(v) : E.lecs.add(v); drawn(); });
      const rd = () => { E.tf = +$('#eTf').value || 0; E.mcq = +$('#eMcq').value || 0; E.calc = +$('#eCalc').value || 0; E.short = +$('#eShort').value || 0; E.min = +$('#eMin').value || 0; };
      $$('input.line', app).forEach(i => i.onchange = rd);
      $('#eStart').onclick = () => { rd(); startExam(); };
    };
    drawn();
  }
  function startExam() {
    const lecs = E.lecs.size ? E.lecs : new Set(Object.keys(LEC).map(Number)), pool = activeAll().filter(q => lecs.has(q.lec));
    const take = (k, n) => shuffle(pool.filter(q => typeOf(q) === k)).slice(0, n).map(q => instOf(q));
    const sections = [['A', 'True / False', 1, take('tf', E.tf)], ['B', 'Select all that apply', 2, take('mcq', E.mcq)], ['C', 'Short answer · 계산', 3, shuffle([...take('calc', E.calc), ...take('short', E.short)])]].filter(s => s[3].length);
    if (!sections.length) { alert('선택한 범위에 문제가 없습니다.'); return; }
    X = { sections, answers: {}, t0: Date.now(), limit: E.min * 60, done: false };
    renderExam();
    if (X.limit) timer = setInterval(tick, 500);
  }
  function tick() {
    const left = Math.max(0, X.limit - Math.floor((Date.now() - X.t0) / 1000)), el = $('#clock');
    if (el) el.textContent = `${pad(Math.floor(left / 60))}:${pad(left % 60)}`;
    if (left <= 0) submitExam();
  }
  function renderExam() {
    let n = 0;
    app.innerHTML = `<div class="timer"><span id="clock">${X.limit ? '' : '∞'}</span><button class="primary" id="submit">제출</button></div>` +
      X.sections.map(([L, name, pt, qs]) => `<div class="sec">${L}. ${name} (${pt}점/문항)</div>` + qs.map(q => { n++; return `<div class="card eq-card" data-n="${n - 1}"><div><span class="qn">${L}${n}.</span></div><div class="qb">${hOf(q).render(q)}</div></div>`; }).join('')).join('');
    X.flat = X.sections.flatMap(s => s[3].map(q => ({ q, pt: s[2], L: s[0] })));
    $$('.eq-card').forEach(card => {
      const q = X.flat[+card.dataset.n].q, t = typeOf(q);
      if (t === 'tf') $$('.tfb', card).forEach(b => b.onclick = () => { $$('.tfb', card).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
      if (t === 'mcq') $$('.opt', card).forEach(b => b.onclick = () => b.classList.toggle('sel'));
    });
    $('#submit').onclick = () => { if (confirm('제출할까요?')) submitExam(); };
    if (X.limit) tick();
  }
  function submitExam() {
    if (!X || X.done) return; X.done = true; stopTimer();
    X.flat.forEach((it, i) => { const card = $(`.eq-card[data-n="${i}"]`); it.ans = hOf(it.q).read(it.q, $('.qb', card)); });
    reviewExam();
  }
  function reviewExam() {
    let n = 0;
    app.innerHTML = `<div class="card" id="scoreBox"></div><div class="ctl" style="margin:0 0 12px"><button class="primary" id="saveX">결과 저장 (진행 상황에 반영)</button><button id="hm">Home</button></div>` +
      X.flat.map((it, i) => `<div class="card" data-n="${i}"><div class="meta"><span class="qn">${it.L}${++n}.</span><span class="pill">${esc(LEC[it.q.lec])}</span><span id="pt${i}" class="pill"></span></div><div class="qb">${hOf(it.q).render(it.q)}</div><div class="fbh"></div></div>`).join('');
    X.flat.forEach((it, i) => {
      const card = $(`.card[data-n="${i}"]`), body = $('.qb', card), h = hOf(it.q), t = typeOf(it.q);
      h.restore(it.q, body, it.ans);
      if (t === 'short') {
        H.short.reveal(it.q, body); it.checked = []; $('.fbh', card).innerHTML = `<div class="fb part"><div class="h">모범 답안</div>${H.short.solution(it.q, it.ans, null, { uid: i })}${refHTML(it.q)}</div>`;
        $$('.key', card).forEach(k => k.onchange = () => { it.checked[+k.dataset.i] = k.checked; scoreAll(); });
        it.auto = false;
      } else {
        const g = h.grade(it.q, it.ans); it.g = g; h.reveal(it.q, body, it.ans, g); it.auto = true;
        const [cls, title] = head(g.res); $('.fbh', card).innerHTML = `<div class="fb ${cls}"><div class="h">${title}</div>${h.solution(it.q, it.ans, g)}${refHTML(it.q)}</div>`;
      }
      const ctl = document.createElement('div'); ctl.className = 'ctl';
      ctl.innerHTML = (t !== 'short' && it.g.res !== 'ok' ? '<button class="mk">맞음으로 처리</button>' : '') + `<button class="ex">${P.archive[it.q.id] ? '제외 취소' : '시험에 안 나옴 (제외)'}</button>`;
      card.appendChild(ctl);
      const mk = $('.mk', ctl);
      if (mk) mk.onclick = () => { it.g = { res: 'ok', pts: 1 }; const f = $('.fb', card); f.className = 'fb ok'; $('.h', f).textContent = '✓ 맞음으로 처리됨'; mk.remove(); scoreAll(); };
      $('.ex', ctl).onclick = e => { e.target.textContent = toggleArchive(it.q.id) ? '제외 취소' : '시험에 안 나옴 (제외)'; };
    });
    $('#saveX').onclick = () => { X.flat.forEach(it => { const t = typeOf(it.q); let res; if (t === 'short') { const ks = it.q.keys || []; res = QZ.shortResult(ks.length ? ks.filter((_, k) => it.checked[k]).length / ks.length : 0); } else res = it.g.res; record(it.q.id, res === 'partial' ? 'hint' : res); }); $('#saveX').disabled = true; $('#saveX').textContent = '저장됨'; };
    $('#hm').onclick = () => home(); scoreAll();
  }
  function scoreAll() {
    let got = 0, max = 0; const sec = {};
    X.flat.forEach((it, i) => {
      const t = typeOf(it.q); let p;
      if (t === 'short') { const ks = it.q.keys || []; p = ks.length ? Math.round(it.pt * 2 * ks.filter((_, k) => it.checked[k]).length / ks.length) / 2 : 0; }
      else p = it.g.pts * it.pt;
      got += p; max += it.pt; (sec[it.L] = sec[it.L] || [0, 0]); sec[it.L][0] += p; sec[it.L][1] += it.pt;
      const el = $('#pt' + i); if (el) el.textContent = `${p} / ${it.pt}점`;
    });
    $('#scoreBox').innerHTML = `<div class="score">${got} / ${max}점 <span class="small">(${Math.round(got / max * 100)}%)</span></div><div class="small">${Object.entries(sec).map(([k, v]) => `${k}: ${v[0]}/${v[1]}`).join(' · ')} · 복수선택은 한 항목만 틀리면 절반 점수, 서술은 체크리스트 비율로 환산 (자가 채점)</div>`;
  }

  home();
})();
