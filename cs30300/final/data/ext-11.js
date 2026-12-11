/* Lecture 11 extension: ORDER / MATCH / SIM items and generators for locks (practice only). */
(function () {
  const { O, X, SIM, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  QZ.GEN_LABEL = QZ.GEN_LABEL || {};

  QZ.add([
    /* ---------- ORDER ---------- */
    O(11, 'race', 'g starts at 0 and T1, T2 each run g++. T1 is preempted right after its addi, T2 then runs its whole increment, and T1 resumes. Order the events that lose an update.', [
      'T1 loads g into a0 (reads 0)',
      'T1 adds 1 to its a0',
      'Context switch from T1 to T2',
      'T2 loads g into a0 (reads 0)',
      'T2 adds 1 to its a0',
      'T2 stores 1 into g',
      'Context switch back to T1',
      'T1 stores 1 into g',
    ], { id: 'order:11:3ptkqx', mode: 'order', why: 'T1\'s a0 is restored with its context, so its final store writes 1 again; two increments leave g = 1.', ref: 'L11 p.4', lvl: 1 }),
    O(11, 'naive lock', 'With acquire() = while (l->held); l->held = 1; recall how two threads both end up inside the critical section. The lock starts free; T1 runs first, is preempted between the test and the set, and runs again only after T2 is inside.', [
      'T1 tests held, sees 0 and leaves the while loop',
      'The CPU switches to T2',
      'T2 tests held, sees 0 and leaves the while loop',
      'T2 sets held = 1 and enters the critical section',
      'The CPU switches back to T1',
      'T1 sets held = 1 and also enters the critical section',
    ], { id: 'order:11:4ggqsf', mode: 'recall', distract: ['T2 sees held == 1 and spins', 'T1 tests held again and sees 1', 'T2 calls release() before T1 resumes'], why: 'T1 already finished its test, so it does not look at held again. The test and the set are not atomic.', ref: 'L11 p.14', lvl: 2 }),
    O(11, 'ticket lock', 'A thread uses a ticket lock that is currently held by someone else. Recall what happens to this thread from calling acquire() until the next waiter after it can proceed.', [
      'Atomically fetch-and-add 1 to ticket, keeping the old value as myturn',
      'Spin while turn differs from myturn',
      'turn becomes equal to myturn, so the thread enters the critical section',
      'On release, add 1 to turn',
      'The thread holding the following number leaves its spin loop',
    ], { id: 'order:11:1q7zkho', mode: 'recall', distract: ['Atomically increment turn to take a number', 'On release, reset ticket to 0', 'On release, set a held flag to 0 so that any spinner may win'], why: 'ticket hands out numbers; turn says whose number is being served. Release advances turn, which yields FIFO order.', ref: 'L11 p.18-19', lvl: 2 }),
    O(11, 'lock', 'T1 already holds the lock when T2 calls acquire(), and T2 makes that call before T1 reads the balance. Order the events.', [
      'T2 calls acquire() and starts waiting',
      'T1 reads, subtracts and writes the balance',
      'T1 calls release()',
      'T2\'s acquire() returns',
      'T2 reads the balance written by T1',
    ], { id: 'order:11:mz0thg', mode: 'order', why: 'T2 cannot enter until T1 releases, so it reads the updated balance and no update is lost.', ref: 'L11 p.10', lvl: 1, lab: true }),

    /* ---------- MATCH ---------- */
    X(11, 'atomic', 'Match each primitive with its behaviour.', [
      ['TestAndSet', 'Always stores the given new value and returns the old one'],
      ['CompareAndSwap', 'Stores the new value only if the old one equals an expected value; returns the old one'],
      ['FetchAndAdd', 'Adds an amount to the value and returns the old one'],
    ], { id: 'match:11:1pt67u1', why: 'All three are atomic read-modify-write operations that return the old value; they differ in what they write.', ref: 'L11 p.15-18', lvl: 1 }),
    X(11, 'atomic', 'Match each x86 instruction with the primitive it supports.', [
      ['xchg', 'Test-And-Set (exchange memory with a register)'],
      ['cmpxchg', 'Compare-And-Swap'],
      ['xadd', 'Fetch-And-Add'],
      ['cli', 'Disabling interrupts'],
    ], { id: 'match:11:132krdl', why: 'xchg = exchange (RISC-V: amoswap), cmpxchg = compare and exchange, xadd = exchange and add, cli = disable interrupts (sti enables).', ref: 'L11 p.12-18', lvl: 2 }),
    X(11, 'requirements', 'Match each lock criterion with its meaning.', [
      ['Mutual exclusion', 'Only one thread is in the critical section at a time'],
      ['Progress', 'If several threads want to enter, one of them must be allowed to proceed'],
      ['Bounded waiting', 'Each waiting thread must eventually be allowed to enter'],
      ['Fairness', 'Each thread gets a fair chance at acquiring the lock'],
      ['Performance', 'Time overhead of the lock, with and without contention'],
    ], { id: 'match:11:1vfgl54', why: 'Progress is about some thread; bounded waiting is about each thread.', ref: 'L11 p.11', lvl: 1 }),
    X(11, 'terms', 'Match each term with its description.', [
      ['Race condition', 'Concurrent access to a shared resource makes the outcome depend on timing'],
      ['Critical section', 'Code that accesses a shared resource'],
      ['Mutual exclusion', 'At most one thread executes the protected code at a time'],
      ['Heisenbug', 'A hard-to-debug, timing-dependent bug'],
      ['Spinlock', 'A waiter busy-waits until the lock is free'],
      ['Mutex', 'A waiter blocks until the lock is free'],
    ], { id: 'match:11:1o9b6ud', why: 'The race is the problem, the critical section is where it happens, mutual exclusion is the property needed, and locks (spinning or blocking) provide it.', ref: 'L11 p.6-9', lvl: 1 }),
    X(11, 'sharing', 'Match each kind of data with where it lives and whether threads share it.', [
      ['Local variable', 'On a thread\'s own stack; not shared'],
      ['Global variable', 'In the static data segment; accessible by any thread'],
      ['Dynamic object', 'On the heap; shared through pointers'],
    ], { id: 'match:11:auvvzu', why: 'Only the stack is per thread. A pointer to a local should never be given to another thread.', ref: 'L11 p.5', lvl: 1 }),
    X(11, 'implementations', 'Match each lock implementation with its characteristic.', [
      ['Disabling interrupts', 'Kernel only; works on a single processor but not on a multiprocessor'],
      ['Held flag with plain load and store', 'Two threads can both pass the test and enter'],
      ['Test-And-Set spinlock', 'Mutual exclusion on multicore, with no guaranteed order of entry'],
      ['Ticket lock', 'Threads enter in the order in which they took numbers'],
    ], { id: 'match:11:1m3tdsy', why: 'Each step fixes a weakness: atomic instructions give multicore mutual exclusion, and the ticket lock adds bounded waiting.', ref: 'L11 p.12-19', lvl: 2, lab: true }),

    /* ---------- fixed SIM ---------- */
    SIM(11, 'implementations', 'Fill in yes or no for each property.', {
      table: { head: ['#', 'Implementation'], rows: [['A', 'Disable interrupts'], ['B', 'while (l->held); l->held = 1;  (plain load/store)'], ['C', 'Test-And-Set spinlock'], ['D', 'Ticket lock']] },
    }, [
      { label: 'A: mutual exclusion on a multiprocessor?', ans: 'no|n' },
      { label: 'B: mutual exclusion on a multiprocessor?', ans: 'no|n' },
      { label: 'C: mutual exclusion on a multiprocessor?', ans: 'yes|y' },
      { label: 'C: guarantees bounded waiting?', ans: 'no|n' },
      { label: 'D: mutual exclusion on a multiprocessor?', ans: 'yes|y' },
      { label: 'D: guarantees bounded waiting?', ans: 'yes|y' },
    ], { id: 'sim:11:opwxr2', steps: 'A: interrupt disable is local to one CPU -> no.\nB: another thread can slip between test and set -> no.\nC: atomic exchange -> mutual exclusion yes, but spinners are unordered -> no bounded waiting.\nD: atomic Fetch-And-Add and turn order -> both yes.', ref: 'L11 p.13-19', lvl: 2 }),
  ]);

  /* ============================== generated: three threads run g++ ============================== */
  QZ.gens.l11_inc = () => {
    const u = Math.random(), target = u < 0.4 ? 1 : u < 0.85 ? 2 : 3;
    const INS = ['ld a0, 0(s1)', 'addi a0, a0, 1', 'sd a0, 0(s1)'];
    for (;;) {
      const g0 = R(10, 80), pc = [0, 0, 0], a0 = [0, 0, 0], stored = [0, 0, 0], sched = [], log = [];
      let g = g0, cur = R(0, 2);
      while (pc.some(p => p < 3)) {
        if (pc[cur] >= 3 || Math.random() < 0.4) cur = pick([0, 1, 2].filter(t => pc[t] < 3));
        const i = pc[cur]++;
        if (i === 0) a0[cur] = g; else if (i === 1) a0[cur]++; else { g = a0[cur]; stored[cur] = g; }
        sched.push(`${sched.length + 1}. T${cur + 1}: ${INS[i]}`);
        log.push(`${log.length + 1}. T${cur + 1} ${INS[i].split(' ')[0]} -> a0(T${cur + 1}) = ${a0[cur]}, g = ${g}`);
      }
      if (g - g0 !== target) continue;
      return {
        kind: 'sim', q: 'Three threads T1, T2, T3 each execute g++ once. s1 holds the address of g, and each thread has its own a0 (saved on context switches). The single CPU executes the instructions in exactly this order. What does each thread store, and what is g at the end?',
        state: { text: `Initial g = ${g0}`, code: sched.join('\n') },
        fields: [
          { label: 'Value stored by T1', ans: stored[0], kind: 'num' },
          { label: 'Value stored by T2', ans: stored[1], kind: 'num' },
          { label: 'Value stored by T3', ans: stored[2], kind: 'num' },
          { label: 'Final value of g', ans: g, kind: 'num' },
        ],
        steps: log.join('\n') + `\n-> final g = ${g}; ${3 - target} update(s) lost (a correct result would be ${g0 + 3}). A thread stores (value it loaded) + 1, and the last store wins.`,
      };
    }
  };
  QZ.GEN_LABEL.l11_inc = 'g++ interleaving trace';

  /* ============================== generated: unlocked withdrawals ============================== */
  QZ.gens.l11_withdraw = () => {
    for (;;) {
      const bal = R(6, 20) * 100000, a = [R(1, 9) * 10000, R(1, 9) * 10000];
      if (a[0] === a[1]) continue;
      const pc = [0, 0], loc = [0, 0], put = [0, 0], sched = [], log = [];
      let b = bal, cur = R(0, 1);
      while (pc[0] < 3 || pc[1] < 3) {
        if (pc[cur] >= 3 || Math.random() < 0.45) cur = pc[1 - cur] < 3 ? 1 - cur : cur;
        const i = pc[cur]++, T = `T${cur + 1}`;
        if (i === 0) loc[cur] = b; else if (i === 1) loc[cur] -= a[cur]; else { b = loc[cur]; put[cur] = b; }
        sched.push(`${sched.length + 1}. ${T}: ${['S1  balance = get_balance(account)', 'S2  balance = balance - amount', 'S3  put_balance(account, balance)'][i]}`);
        log.push(`${log.length + 1}. ${T} S${i + 1} -> ${T} local balance = ${loc[cur]}, account = ${b}`);
      }
      const correct = bal - a[0] - a[1];
      if (b === correct) continue;
      return {
        kind: 'sim', q: 'Two threads run withdraw() on the same account without a lock; balance is a local variable. The statements execute in exactly this order. Trace the account.',
        state: { text: `Initial account = ${bal}\nT1 amount = ${a[0]}, T2 amount = ${a[1]}`, code: sched.join('\n') },
        fields: [
          { label: 'Value T1 writes with put_balance', ans: put[0], kind: 'num' },
          { label: 'Value T2 writes with put_balance', ans: put[1], kind: 'num' },
          { label: 'Final account balance', ans: b, kind: 'num' },
          { label: 'Final balance minus the correct balance', ans: b - correct, kind: 'num' },
        ],
        steps: log.join('\n') + `\n-> final ${b}; correct (serial) result ${bal} - ${a[0]} - ${a[1]} = ${correct}; difference ${b - correct}: the earlier write was overwritten by a value computed from the old balance.`,
      };
    }
  };
  QZ.GEN_LABEL.l11_withdraw = 'Unlocked withdraw() trace';

  /* ============================== generated: ticket lock ============================== */
  QZ.gens.l11_ticket = () => {
    const want = pick(['B', 'C', 'D']);
    for (;;) {
      const t0 = R(0, 20), len = R(6, 8), events = [], log = [], my = {}, order = [];
      let ticket = t0, turn = t0, n = 0;
      const names = ['A', 'B', 'C', 'D', 'E', 'F'];
      const holder = () => order.find(x => my[x] === turn);
      const waiting = () => order.filter(x => my[x] > turn);
      const status = () => `ticket = ${ticket}, turn = ${turn}, holder = ${holder() || 'none'}, spinning = ${waiting().join(',') || 'none'}`;
      while (events.length < len) {
        const h = holder();
        if (h && n > 0 && (n >= 6 || Math.random() < 0.4)) {
          turn++; events.push(`${events.length + 1}. The current lock holder calls release()`);
          log.push(`${events.length}. ${h} releases -> ${status()}`);
        } else if (n < 6) {
          const x = names[n++]; my[x] = ticket++; order.push(x);
          events.push(`${events.length + 1}. Thread ${x} calls acquire()`);
          log.push(`${events.length}. ${x} gets myturn = ${my[x]} -> ${status()}`);
        } else break;
      }
      const h = holder(), w = waiting().length;
      if (h !== want || w < 1 || n < 4) continue;
      const q = pick(order.slice(2));
      return {
        kind: 'sim', q: 'A ticket lock is initially free. Each acquire() takes a number and spins until it is served. Apply the events in order, then answer about the state after the last event.',
        state: { text: `Initially ticket = ${t0}, turn = ${t0}\n` + events.join('\n') },
        fields: [
          { label: `myturn value of thread ${q}`, ans: my[q], kind: 'num' },
          { label: 'Final ticket', ans: ticket, kind: 'num' },
          { label: 'Final turn', ans: turn, kind: 'num' },
          { label: 'Thread holding the lock (letter)', ans: h, kind: 'text' },
          { label: 'Number of spinning threads', ans: w, kind: 'num' },
        ],
        steps: log.join('\n') + `\n-> each acquire increments ticket, each release increments turn; the holder is the thread with myturn == turn (${h}), and those with larger numbers spin (${w}).`,
      };
    }
  };
  QZ.GEN_LABEL.l11_ticket = 'Ticket lock trace';

  /* ============================== generated: atomic primitives on one variable ============================== */
  QZ.gens.l11_atomic = () => {
    for (;;) {
      const v0 = R(0, 3), calls = [], rets = [], log = [];
      let v = v0, ok = 0, fail = 0;
      const kinds = ['T', 'C', 'C', 'F'].sort(() => Math.random() - 0.5);
      for (const k of kinds) {
        const old = v; let s;
        if (k === 'T') { const nv = R(0, 5); if (nv === v) break; s = `TestAndSet(&v, ${nv})`; v = nv; }
        else if (k === 'F') { const a = R(1, 4); s = `FetchAndAdd(&v, ${a})`; v += a; }
        else {
          const hit = Math.random() < 0.5, exp = hit ? v : pick([0, 1, 2, 3, 4, 5].filter(x => x !== v)), nv = R(0, 6);
          if (nv === v) break;
          s = `CompareAndSwap(&v, ${exp}, ${nv})`; if (exp === v) { v = nv; ok++; } else fail++;
        }
        calls.push(s); rets.push(old); log.push(`${s}: returns old value ${old}; v is now ${v}${old === v ? ' (comparison failed, no write)' : ''}`);
      }
      if (calls.length < 4 || !ok || !fail) continue;
      return {
        kind: 'sim', q: 'The calls below run one after another on the shared int v. Give each return value and the final v. Parameter order: TestAndSet(v, new), CompareAndSwap(v, expected, new), FetchAndAdd(v, a).',
        state: { text: `Initially v = ${v0}`, code: calls.map((c, i) => `r${i + 1} = ${c};`).join('\n') },
        fields: rets.map((r, i) => ({ label: `r${i + 1}`, ans: r, kind: 'num' })).concat([{ label: 'Final v', ans: v, kind: 'num' }]),
        steps: log.join('\n') + `\n-> final v = ${v}. Every primitive returns the OLD value.`,
      };
    }
  };
  QZ.GEN_LABEL.l11_atomic = 'TAS / CAS / FAA state trace';

  /* ============================== generated: the broken load/store lock ============================== */
  QZ.gens.l11_naive = () => {
    const target = R(1, 3);
    for (;;) {
      const st = [0, 0, 0], sched = [], log = []; /* 0 = testing, 1 = passed test, 2 = inside */
      let held = 0;
      const len = R(5, 7);
      while (sched.length < len && st.some(s => s < 2)) {
        const t = pick([0, 1, 2].filter(i => st[i] < 2)), T = `T${t + 1}`;
        sched.push(t);
        if (st[t] === 0) {
          if (held === 0) { st[t] = 1; log.push(`${T}: test reads held = 0 -> leaves the while loop (held still 0)`); }
          else log.push(`${T}: test reads held = 1 -> keeps spinning`);
        } else { held = 1; st[t] = 2; log.push(`${T}: held = 1 -> enters the critical section`); }
      }
      const inside = st.filter(s => s === 2).length;
      if (inside !== target || st.includes(1) || new Set(sched).size < 3) continue;
      return {
        kind: 'sim', q: 'T1, T2, T3 call acquire(): while (l->held); l->held = 1; Each scheduled step is either ONE evaluation of the while condition (the thread leaves the loop if it reads 0) or, if that thread has already left the loop, the store l->held = 1, after which it is inside. Nobody releases. Who is inside after these steps?',
        state: { text: 'Initially held = 0\nSteps in order (which thread runs one step):\n' + sched.map((t, i) => `${i + 1}. T${t + 1}`).join('\n') },
        fields: [0, 1, 2].map(t => ({ label: `T${t + 1} inside the critical section? (yes/no)`, ans: st[t] === 2 ? 'yes|y' : 'no|n', kind: 'text' }))
          .concat([{ label: 'Number of threads inside', ans: inside, kind: 'num' }]),
        steps: log.map((l, i) => `${i + 1}. ${l}`).join('\n') + `\n-> ${inside} thread(s) inside. ${inside > 1 ? 'Mutual exclusion is violated: they all passed the test before the flag was set. An atomic test-and-set would admit only one.' : 'This schedule happens to admit one thread, but other schedules break mutual exclusion.'}`,
      };
    }
  };
  QZ.GEN_LABEL.l11_naive = 'Broken load/store lock trace';

  QZ.add([
    G(11, 'race', 'l11_inc', { id: 'gen:11:1vi64r0', ref: 'L11 p.4', lvl: 3 }),
    G(11, 'race', 'l11_withdraw', { id: 'gen:11:ghldo', ref: 'L11 p.2-3', lvl: 2 }),
    G(11, 'ticket lock', 'l11_ticket', { id: 'gen:11:6082za', ref: 'L11 p.18-19', lvl: 3 }),
    G(11, 'atomic', 'l11_atomic', { id: 'gen:11:1synoz3', ref: 'L11 p.15-18', lvl: 2 }),
    G(11, 'naive lock', 'l11_naive', { id: 'gen:11:1usa98l', ref: 'L11 p.14', lvl: 3 }),
  ]);
})();
