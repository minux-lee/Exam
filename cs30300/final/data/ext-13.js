/* Lecture 13 extension: ORDER / MATCH / SIM items (practice only) for concurrency bugs. */
(function () {
  const { O, X, SIM, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const list = a => a.length ? a.slice().sort((x, y) => x - y).join(',') : 'none';
  const T = i => 'T' + i;

  QZ.add([
    /* ---------- ORDER ---------- */
    O(13, 'example', 'Thread A: lock1 then lock2. Thread B: lock2 then lock1. A is switched out right after getting its first lock, B then runs until it can no longer run, and A resumes. Recall the events up to the point where both are stuck.', [
      'A acquires lock1',
      'The CPU switches from A to B',
      'B acquires lock2',
      'B requests lock1 and blocks',
      'A resumes, requests lock2 and blocks',
    ], { id: 'order:13:1lu8mcv', mode: 'recall', distract: ['B releases lock2 so that A can continue', 'The OS takes lock1 away from A and gives it to B', 'A acquires lock2 before it is switched out'], why: 'Each thread ends up holding one lock and waiting for the other: circular waiting. No one releases or revokes anything.', ref: 'L13 p.5', lvl: 1 }),
    O(13, 'trylock', 'A thread uses the trylock technique for two locks, and the second lock is currently held by someone else. Recall what the thread does, from the label try_again up to going around again.', [
      'Acquire lock1',
      'Attempt lock2 with trylock',
      'trylock reports that lock2 was not acquired',
      'Release lock1',
      'Jump back to try_again',
    ], { id: 'order:13:u2967t', mode: 'recall', distract: ['Sleep while holding lock1 until lock2 is released', 'Forcibly take lock2 away from its owner', 'Abort the process that holds lock2'], why: 'Voluntarily giving up lock1 means the thread never waits while holding a resource that cannot be taken from it.', ref: 'L13 p.10', lvl: 1 }),
    O(13, 'recovery', 'Recovery aborts one process at a time. In this run, exactly two aborts turn out to be needed. Order the events.', [
      'A deadlock is detected',
      'One deadlocked process is chosen and aborted',
      'Detection is run again and still finds a cycle',
      'A second deadlocked process is aborted',
      'Detection is run again and finds no cycle',
    ], { id: 'order:13:1wmo2xs', mode: 'order', why: 'Detection must be repeated after every abort, because only it tells whether another victim is needed.', ref: 'L13 p.11', lvl: 1 }),
    O(13, 'order violation', 'Fixed version of the creator/new-thread example: semaphore s starts at 0, and the new thread happens to run before the creator stores the pointer mThread. Recall the order of events.', [
      'The creator calls the thread-create function and the new thread starts running',
      'The new thread calls sem_wait(s) and blocks',
      'The creator stores the returned value into mThread',
      'The creator calls sem_post(s)',
      'The new thread wakes up and reads through mThread',
    ], { id: 'order:13:k8j6gw', mode: 'recall', distract: ['The new thread reads through mThread and then calls sem_post(s)', 'The creator calls sem_wait(s) before storing mThread', 'The creator calls sem_post(s) before the thread-create call'], why: 'The post comes after the assignment and the wait comes before the use, so the use cannot overtake the initialization.', ref: 'L13 p.14', lvl: 2 }),

    /* ---------- MATCH ---------- */
    X(13, 'prevention', 'Match each prevention technique with the necessary condition it removes.', [
      ['Always acquire locks in one fixed order', 'Circular waiting'],
      ['Acquire all needed locks in one atomic step', 'Wait while holding (hold-and-wait)'],
      ['Use trylock and release held locks when it fails', 'No preemption'],
    ], { id: 'match:13:60ytdi', why: 'Ordering prevents a cycle from closing; atomic acquisition means nobody holds some locks while waiting for others; giving up on failure makes held locks effectively revocable.', ref: 'L13 p.8-10', lvl: 1 }),
    X(13, 'terms', 'Match each term with its meaning.', [
      ['Resource', 'Any passive thing a thread needs to do its job'],
      ['Preemptable resource', 'Can be taken away by the OS'],
      ['Non-preemptable resource', 'Must be left with the thread'],
      ['Starvation', 'A thread waits indefinitely'],
      ['Deadlock', 'Circular waiting for resources'],
    ], { id: 'match:13:vo9ak4', why: 'Deadlock implies starvation of the threads involved, but starvation can occur without any cycle.', ref: 'L13 p.4', lvl: 1 }),
    X(13, 'recovery', 'Match each recovery action or requirement with its consequence or purpose.', [
      ['Abort all deadlocked processes', 'Every one of them has to start over'],
      ['Abort one process at a time', 'Detection is rerun after each step until the cycle is gone'],
      ['Select a victim for resource preemption', 'Decides which process loses which resource'],
      ['Roll back the victim', 'Returns it to a previous state'],
      ['Guard against starvation', 'Keeps one process from being the loser again and again'],
    ], { id: 'match:13:kyn2vl', why: 'Abort is simple but throws work away; preemption keeps processes alive but needs selection, rollback and starvation prevention.', ref: 'L13 p.11', lvl: 2 }),
    X(13, 'bug classes', 'Match each symptom with the kind of problem it is.', [
      ['A value is checked, changed by another thread, then used', 'Atomicity violation'],
      ['Data is used before another thread has initialized it', 'Order violation'],
      ['Threads wait on one another in a cycle', 'Deadlock'],
      ['One thread waits without bound while the others keep progressing', 'Starvation without deadlock'],
    ], { id: 'match:13:i3hkyq', why: 'Atomicity: a region was assumed uninterrupted (fix with a lock). Order: A was assumed to precede B (fix with a condition variable or semaphore).', ref: 'L13 p.4, p.12-14', lvl: 1 }),
    X(13, 'drawbacks', 'Match each approach with its characteristic weakness.', [
      ['One lock for the entire system', 'Serializes even unrelated work'],
      ['A global lock wrapped around acquiring all needed locks', 'Needs the full set of locks to be known in advance'],
      ['trylock, release and retry', 'Threads may stay busy retrying without progress (livelock)'],
      ['Abort every deadlocked process', 'Throws away the work of all of them'],
    ], { id: 'match:13:7a36zc', why: 'Each fix trades something: concurrency, advance knowledge, progress guarantees, or completed work.', ref: 'L13 p.8-11', lvl: 2 }),

    /* ---------- static SIM ---------- */
    SIM(13, 'atomicity', 'Thread 1 runs S1: if (info) and, only if true, S2: fputs(info, f). Thread 2 runs S3: info = NULL. Initially info points to a valid string. For each interleaving, what does fputs receive? Answer valid, NULL, or none (fputs is not called).',
      { code: 'Run 1:  S1, S2, S3\nRun 2:  S3, S1, (S2 if S1 is true)\nRun 3:  S1, S3, S2' },
      [
        { label: 'Run 1: fputs receives', ans: 'valid|valid string|valid pointer|string', kind: 'text' },
        { label: 'Run 2: fputs receives', ans: 'none|not called|skipped|nothing', kind: 'text' },
        { label: 'Run 3: fputs receives', ans: 'null', kind: 'text' },
      ], { id: 'sim:13:fkzfro', steps: 'Run 1: S1 true, S2 gets the valid string, S3 clears it afterwards.\nRun 2: S3 sets info = NULL, S1 is false, S2 is skipped.\nRun 3: S1 true, S3 sets info = NULL, S2 passes NULL to fputs: the atomicity violation. S1 and S2 must execute atomically with respect to S3.', ref: 'L13 p.13', lvl: 1 }),
    SIM(13, 'livelock', 'T1 loops: lock(A); trylock(B); on failure unlock(A) and retry. T2 does the same with B first and A second. They run in exact lockstep: in every round both first locks are taken, then both trylocks run, then both release. Trace 3 complete rounds.',
      { text: 'Both locks are free at the start. No random delay is added.' },
      [
        { label: 'Total number of failed trylock calls after 3 rounds', ans: 6, kind: 'num' },
        { label: 'Number of times a thread obtained both locks', ans: 0, kind: 'num' },
        { label: 'Number of locks held right after round 3', ans: 0, kind: 'num' },
        { label: 'Name of this situation (threads keep running, no progress)', ans: 'livelock|live lock', kind: 'text' },
      ], { id: 'sim:13:rfrd1o', steps: 'Round 1: T1 holds A, T2 holds B; T1 trylock(B) fails, T2 trylock(A) fails (2 failures); both release.\nRound 2: same pattern (4 failures).\nRound 3: same pattern (6 failures); both release, so no lock is held.\nNeither ever holds both: livelock. A random delay before retrying breaks the symmetry.', ref: 'L13 p.10', lvl: 2 }),
  ]);

  /* ============================== helpers ============================== */
  /* next[i] = thread that i waits for, or null. Returns {cyc, stuck, ncyc} */
  function analyse(next, ids) {
    const cyc = new Set(), stuck = new Set(); let ncyc = 0;
    ids.forEach(s => {
      const seen = []; let x = s;
      while (x !== null && !seen.includes(x)) { seen.push(x); x = next[x]; }
      if (x !== null) {
        const loop = seen.slice(seen.indexOf(x));
        if (!cyc.has(x)) ncyc++;
        loop.forEach(v => cyc.add(v));
      }
    });
    ids.forEach(s => { let x = s, n = 0; while (x !== null && !cyc.has(x) && n++ < ids.length) x = next[x]; if (x !== null && !cyc.has(s)) stuck.add(s); });
    return { cyc: [...cyc], stuck: [...stuck], ncyc };
  }

  /* ============================== generated: resource-allocation graph ============================== */
  QZ.gens.l13_waitGraph = () => {
    for (let tries = 0; tries < 500; tries++) {
      const n = R(6, 7), ids = Array.from({ length: n }, (_, i) => i + 1);
      const u = Math.random(), want = u < 0.2 ? 0 : u < 0.7 ? 1 : 2;
      const order = shuffle(ids), next = {}; let p = 0;
      for (let c = 0; c < want; c++) {
        const size = want === 2 ? 2 : R(2, 4), m = order.slice(p, p + size); p += size;
        m.forEach((t, k) => { next[t] = m[(k + 1) % m.length]; });
      }
      /* remaining threads only wait for already placed threads, so no new cycle appears */
      for (let k = p; k < n; k++) next[order[k]] = (k === 0 || Math.random() < 0.2) ? null : order[R(0, k - 1)];
      const r = analyse(next, ids);
      if (r.ncyc !== want) continue;
      if (want === 0 && ids.filter(t => next[t] !== null).length < 3) continue;
      const names = shuffle(['A', 'B', 'C', 'D', 'E', 'F', 'G'].slice(0, n));
      const lockOf = t => 'L' + names[t - 1];
      const chain = s => {
        const seen = [s]; let x = next[s], out = T(s);
        while (x !== null) {
          out += ` -> ${T(x)}`;
          if (seen.includes(x)) return out + '  (cycle reached: never proceeds)';
          seen.push(x); x = next[x];
        }
        return out + '  (ends at a thread that waits for nothing: eventually proceeds)';
      };
      return {
        kind: 'sim', q: 'Each lock is a mutex. A thread releases its lock only after it has obtained the lock it is waiting for (if any) and finished. Analyse this snapshot.',
        state: { table: { head: ['Thread', 'Holds', 'Waiting for'], rows: ids.map(t => [T(t), lockOf(t), next[t] === null ? '- (running)' : lockOf(next[t])]) } },
        fields: [
          { label: 'Threads that are on a cycle (numbers only, ascending, comma-separated; or none)', ans: list(r.cyc), kind: 'text' },
          { label: 'Threads NOT on a cycle that still can never proceed (same format; or none)', ans: list(r.stuck), kind: 'text' },
          { label: 'Minimum number of threads to abort (releasing their locks) so that no cycle remains', ans: r.ncyc, kind: 'num' },
        ],
        steps: 'Follow "waits for the holder of" from each thread:\n' + ids.map(chain).join('\n') + `\n-> on a cycle: ${list(r.cyc)}; blocked behind a cycle: ${list(r.stuck)}; ${r.ncyc} separate cycle(s), so ${r.ncyc} abort(s).`,
      };
    }
    throw new Error('l13_waitGraph failed');
  };
  QZ.GEN_LABEL.l13_waitGraph = 'Resource-allocation graph: find the cycle';

  /* ============================== generated: schedule snapshot ============================== */
  QZ.gens.l13_schedule = () => {
    const wantDead = Math.random() < 0.55;
    for (let tries = 0; tries < 3000; tries++) {
      const ids = [1, 2, 3], locks = ['X', 'Y', 'Z'];
      const prog = {}; ids.forEach(t => { prog[t] = shuffle(locks).slice(0, 2); });
      const sched = shuffle([1, 1, 2, 2, 3, 3]);
      const owner = {}, pc = { 1: 0, 2: 0, 3: 0 }, wait = { 1: null, 2: null, 3: null }, log = [];
      sched.forEach((t, i) => {
        let msg;
        if (wait[t]) msg = `${T(t)} is blocked, nothing happens`;
        else {
          const l = prog[t][pc[t]];
          if (owner[l] === undefined) { owner[l] = t; pc[t]++; msg = `${T(t)} acquires ${l}`; }
          else { wait[t] = l; msg = `${T(t)} requests ${l} (held by ${T(owner[l])}) and blocks`; }
        }
        const held = locks.map(l => `${l}:${owner[l] === undefined ? 'free' : T(owner[l])}`).join(' ');
        log.push(`Turn ${i + 1}: ${msg}  |  ${held}`);
      });
      const next = {}; ids.forEach(t => { next[t] = wait[t] ? owner[wait[t]] : null; });
      const r = analyse(next, ids);
      const blocked = ids.filter(t => wait[t]);
      if (!blocked.length || (r.cyc.length > 0) !== wantDead) continue;
      const nheld = Object.keys(owner).length;
      return {
        kind: 'sim', q: 'Three threads each acquire two mutexes in the order shown. Each turn in the schedule lets that thread attempt its next acquire (a blocked thread does nothing). No lock is released during the schedule. Describe the state afterwards.',
        state: { table: { head: ['Thread', '1st acquire', '2nd acquire'], rows: ids.map(t => [T(t), prog[t][0], prog[t][1]]) }, text: `All locks start free. Schedule: ${sched.map(T).join(', ')}` },
        fields: [
          { label: 'Blocked threads (numbers only, ascending, comma-separated; or none)', ans: list(blocked), kind: 'text' },
          { label: 'Threads in a circular wait (same format; or none)', ans: list(r.cyc), kind: 'text' },
          { label: 'Number of locks currently held', ans: nheld, kind: 'num' },
        ],
        steps: log.join('\n') + `\n-> blocked: ${list(blocked)}; ` + (r.cyc.length ? `circular wait among ${list(r.cyc)}: deadlock.` : 'no cycle: the chain ends at a thread that is not blocked, which can finish and release its locks.') + ` ${nheld} lock(s) held.`,
      };
    }
    throw new Error('l13_schedule failed');
  };
  QZ.GEN_LABEL.l13_schedule = 'Lock schedule trace: blocked and deadlocked threads';

  /* ============================== generated: lock ordering ============================== */
  QZ.gens.l13_lockOrder = () => {
    const wantCycle = Math.random() < 0.5;
    for (let tries = 0; tries < 3000; tries++) {
      const ids = [1, 2, 3, 4];
      const pairs = ids.map(() => shuffle([1, 2, 3, 4]).slice(0, 2));
      if (new Set(pairs.map(p => p.join('>'))).size < 4) continue;
      const viol = ids.filter(t => pairs[t - 1][0] > pairs[t - 1][1]);
      if (viol.length < 1 || viol.length > 3) continue;
      /* shortest cycle in the lock graph; every thread contributes one edge */
      let best = 0, bestPath = null;
      const dfs = (start, at, path) => {
        pairs.forEach((p, i) => {
          if (p[0] !== at || path.includes(i)) return;
          if (p[1] === start) { if (!best || path.length + 1 < best) { best = path.length + 1; bestPath = path.concat(i); } return; }
          if (path.some(j => pairs[j][0] === p[1])) return;
          dfs(start, p[1], path.concat(i));
        });
      };
      [1, 2, 3, 4].forEach(s => dfs(s, s, []));
      if ((best > 0) !== wantCycle) continue;
      return {
        kind: 'sim', q: 'Each thread runs once: it acquires its first mutex, then its second while still holding the first, then releases both. No other locks exist. The proposed lock order is L1 before L2 before L3 before L4.',
        state: { table: { head: ['Thread', '1st acquire', '2nd acquire'], rows: ids.map(t => [T(t), 'L' + pairs[t - 1][0], 'L' + pairs[t - 1][1]]) } },
        fields: [
          { label: 'Threads that violate the proposed order (numbers only, ascending, comma-separated)', ans: list(viol), kind: 'text' },
          { label: 'With the code as shown, can some interleaving deadlock? (yes/no)', ans: best ? 'yes|y' : 'no|n', kind: 'text' },
          { label: 'Fewest threads that can form a deadlock (0 if deadlock is impossible)', ans: best, kind: 'num' },
        ],
        steps: 'Edges (held lock -> requested lock):\n' + ids.map(t => `${T(t)}: L${pairs[t - 1][0]} -> L${pairs[t - 1][1]}${viol.includes(t) ? '   violates the order (higher number first)' : ''}`).join('\n') +
          (best ? `\nShortest cycle uses ${bestPath.map(i => T(i + 1)).join(', ')}: each holds its first lock and waits for the next one's, so deadlock is possible with ${best} threads.` : '\nNo path of edges returns to its starting lock, so no circular wait can form. An order violation alone does not guarantee that a deadlock is possible.') +
          `\n-> violators ${list(viol)}.`,
      };
    }
    throw new Error('l13_lockOrder failed');
  };
  QZ.GEN_LABEL.l13_lockOrder = 'Lock ordering: violators and possible cycles';

  QZ.add([
    G(13, 'resource graph', 'l13_waitGraph', { id: 'gen:13:1b9dx23', ref: 'L13 p.7, p.11', lvl: 2 }),
    G(13, 'schedule trace', 'l13_schedule', { id: 'gen:13:up42bl', ref: 'L13 p.5-7', lvl: 2 }),
    G(13, 'lock ordering', 'l13_lockOrder', { id: 'gen:13:1dgw9i1', ref: 'L13 p.7-8', lvl: 3 }),
  ]);
})();
