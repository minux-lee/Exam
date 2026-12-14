/* Lecture 12 extension: ORDER / MATCH / SIM items (practice only) for condition variables and semaphores. */
(function () {
  const { O, X, SIM, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const list = a => a.length ? a.join(',') : 'none';
  const byNum = a => a.slice().sort((x, y) => +x.slice(1) - +y.slice(1));

  /* ============================== static ORDER / MATCH / SIM ============================== */
  QZ.add([
    O(12, 'condition variable', 'T holds mutex `m` and calls `cond_wait(&cv, &m)`; another thread later signals `cv`. Recall what happens, in order.', [
      'T calls `cond_wait` while holding `m`',
      'T releases `m` and goes to sleep on `cv` in one atomic step',
      'Another thread calls `cond_signal(&cv)`, waking T',
      'T acquires `m` again',
      '`cond_wait` returns to T',
    ], { id: 'order:12:yuwqg9', mode: 'recall', distract: ['`cond_wait` returns to T, and only afterwards does T try to lock `m`', 'T goes to sleep on `cv` while keeping `m` locked', 'The CV stores a signal count that T consumes later'], why: 'Unlock and sleep are atomic; the wakeup does not hand over the mutex by itself, so T reacquires m before the call returns.', ref: 'L12 p.7', lvl: 1, lab: true }),
    O(12, 'memoryless', '`signal_example()` (lock, cond_signal, unlock) and `wait_example()` (lock, cond_wait, unlock) share a mutex and a CV. T1 runs its whole function first. Order the events.', [
      'T1 locks the mutex and calls `cond_signal` while the CV queue is empty',
      'The signal has no effect and T1 unlocks the mutex',
      'T2 locks the mutex and calls `cond_wait`',
      'T2 releases the mutex and sleeps, with no pending signal to wake it',
    ], { id: 'order:12:vu69y2', mode: 'order', why: 'A CV is memoryless, so the earlier signal is gone. If nobody signals again, T2 sleeps forever (lost wakeup).', ref: 'L12 p.8-9', lvl: 1 }),
    O(12, 'bounded buffer CV', 'With `if` instead of `while` in `get()`: two consumers C1, C2 and one producer P; the buffer starts empty. C2 gets the mutex before the woken C1 does. Order the events that lead to the bug.', [
      'C1 finds the buffer empty and calls `cond_wait`',
      'P inserts one item and signals the CV',
      'C2 acquires the mutex before C1 and removes the item',
      'C2 releases the mutex and C1 reacquires it inside `cond_wait`',
      'C1 continues past the `if` and removes from the empty buffer',
    ], { id: 'order:12:1hh72ik', mode: 'order', why: 'The condition changed between the signal and C1 reacquiring the mutex. A while loop would make C1 test it again.', ref: 'L12 p.11-12', lvl: 2 }),
    O(12, 'semaphore impl', 'Recall the body of the queue-based semaphore `wait(S)` for a call that has to block, in order.', [
      'Decrement `S->value`',
      'Test whether `S->value < 0`',
      'Add this process to the queue `Q`',
      'Call `block()`',
    ], { id: 'order:12:3lhytl', mode: 'recall', distract: ['Increment `S->value`', 'Spin until `S->value > 0`', 'Remove a process from `Q` and wake it up'], why: 'wait decrements first, then tests; a negative result means the caller queues itself and blocks (no busy waiting).', ref: 'L12 p.16', lvl: 1, lab: true }),
    O(12, 'bounded buffer sem', 'Recall the lecture code of the semaphore-based `put(data)` (producer), in order.', [
      '`sem_wait(&empty)`',
      '`sem_wait(&mutex)`',
      'Advance `tail` and store `data` in the buffer',
      '`sem_post(&mutex)`',
      '`sem_post(&full)`',
    ], { id: 'order:12:1ndplde', mode: 'recall', distract: ['`sem_wait(&full)`', '`sem_post(&empty)`', '`cond_wait(&full, &mutex)`'], why: 'First reserve a free slot, then enter the critical section; afterwards leave it and announce a filled slot. Waiting on mutex first can deadlock.', ref: 'L12 p.19', lvl: 2, lab: true }),
    O(12, 'sem vs CV', 'Recall `sema_wait` implemented with a mutex `m`, a CV `c` and a counter `v`, for a caller that finds `v == 0` and is later woken after a `sema_signal` (one pass through the wait).', [
      'Lock the mutex `m`',
      'Test `v <= 0` in a `while` loop (true at first)',
      '`cond_wait` on `c`, releasing `m` while asleep',
      'After waking with `m` held again, test `v <= 0` once more (now false)',
      'Decrement `v`',
      'Unlock `m`',
    ], { id: 'order:12:1h4pjcc', mode: 'recall', distract: ['Decrement `v` before testing it', 'Skip the second test because the signal guarantees `v > 0`', 'Increment `v` and call `cond_signal`'], why: 'The loop rechecks the state after every wakeup, and v is decremented only once it is positive, so v never goes negative.', ref: 'L12 p.20', lvl: 2, lab: true }),
    O(12, 'bounded buffer sem', 'Wrong wait order: `put` does wait(mutex) then wait(empty); `get` does wait(full) then wait(mutex). The buffer is full. A producer runs until it blocks, then a consumer runs. Order the events.', [
      'The producer passes `sem_wait(&mutex)` and now holds the mutex',
      'The producer blocks on `sem_wait(&empty)`',
      'The consumer passes `sem_wait(&full)`',
      'The consumer blocks on `sem_wait(&mutex)`',
    ], { id: 'order:12:pjthgi', mode: 'order', why: 'The producer sleeps holding the mutex, so the consumer can never reach sem_post(&empty): deadlock.', ref: 'L12 p.19', lvl: 2, lab: true }),

    X(12, 'condition variable', 'Match each operation with its behavior.', [
      ['`cond_wait(cv, m)`', 'Sleeps and releases m atomically; reacquires m before returning'],
      ['`cond_signal(cv)`', 'Wakes one of the threads waiting on cv, if there is any'],
      ['`cond_broadcast(cv)`', 'Wakes all threads waiting on cv'],
      ['`pthread_mutex_lock(m)`', 'Enters the critical section, blocking while another thread holds m'],
    ], { id: 'match:12:suy9n8', why: 'signal = one waiter, broadcast = all; both do nothing when nobody waits.', ref: 'L12 p.6-8', lvl: 1 }),
    X(12, 'requirements', 'Match each synchronization requirement or goal with its meaning.', [
      ['Mutual exclusion', 'At most one thread is in the critical section'],
      ['Progress', 'If several threads want to enter, one of them must be allowed to proceed'],
      ['Bounded waiting', 'Every waiting thread is eventually allowed to enter'],
      ['Fairness', 'Each thread gets a fair chance at acquiring the lock'],
      ['Performance', 'Time overhead of the lock with and without contention'],
    ], { id: 'match:12:36y7p3', why: 'The first three are correctness requirements: progress is deadlock-freedom, bounded waiting is starvation-freedom.', ref: 'L12 p.10', lvl: 1 }),
    X(12, 'bounded buffer CV', 'Match each bounded-buffer design with its main behavior.', [
      ['Lock only', 'A put on a full buffer drops the item; a get on an empty buffer returns NULL'],
      ['`if` + one CV', 'A woken thread proceeds without checking that the condition still holds'],
      ['`while` + one CV', 'A signal may wake a thread of the same kind, leaving everyone asleep'],
      ['`while` + two CVs', 'Each signal is aimed at the other kind of thread and woken threads recheck'],
    ], { id: 'match:12:1b2h39p', why: 'Each step fixes the previous flaw: waiting, then rechecking, then waking the right side.', ref: 'L12 p.4, p.11-13', lvl: 2 }),
    X(12, 'bounded buffer sem', 'Capacity N bounded buffer with semaphores. Match each item.', [
      ['`mutex`', 'Initial value 1; protects the buffer and indices'],
      ['`empty`', 'Initial value N; counts free slots'],
      ['`full`', 'Initial value 0; counts filled slots'],
      ['join semaphore (not part of the buffer)', 'Initial value 0; records that a thread has finished'],
    ], { id: 'match:12:1f8y7fe', why: 'Resource counts start at the number of available units; a "has it happened yet" semaphore starts at 0; a lock starts at 1.', ref: 'L12 p.17-19', lvl: 1, lab: true }),
    X(12, 'primitives', 'Match each synchronization primitive with how the lecture summarizes it.', [
      ['Disabling interrupts', 'Only for the kernel on a single CPU'],
      ['Spinlocks', 'Busy waiting, implemented using atomic instructions'],
      ['Mutexes + condition variables', 'The pair used in Pthreads'],
      ['Semaphores', 'Come in binary (lock-like) and counting forms'],
    ], { id: 'match:12:kx2ix4', why: 'Summary of the primitives from low level to higher level.', ref: 'L12 p.21', lvl: 1 }),
    X(12, 'sem vs CV', 'No thread is currently waiting on the object (the semaphore value is 0). Match each call with what happens.', [
      ['`cond_signal(&cv)`', 'Nothing at all is recorded'],
      ['`sem_post(&s)`', 'The value becomes 1, so a later wait passes'],
      ['`cond_wait(&cv, &m)`', 'The caller releases a mutex and sleeps'],
      ['`sem_wait(&s)`', 'The caller sleeps; no mutex argument is involved'],
    ], { id: 'match:12:1u0de8p', why: 'The semaphore remembers a post in its value; the CV has only a queue of waiters.', ref: 'L12 p.7, p.9, p.15-18', lvl: 2, lab: true }),

    SIM(12, 'semaphore uses', '`T` is initialized to 0. The child runs `ThreadFinish` completely **before** the parent calls `ThreadJoin`. Use the queue-based semaphore.', {
      code: 'ThreadJoin   { sem_wait(&T); }\nThreadFinish { sem_post(&T); }',
    }, [
      { label: 'Value of T right after ThreadFinish', ans: 1, kind: 'num' },
      { label: 'Does ThreadJoin block? (yes / no)', ans: 'no|n', kind: 'text' },
      { label: 'Value of T after ThreadJoin', ans: 0, kind: 'num' },
    ], { id: 'sim:12:1t3okxm', steps: 'post: T = 0 + 1 = 1 (nobody to wake; the event is stored in the value)\nwait: T = 1 - 1 = 0, not negative, so ThreadJoin returns at once.\nA CV signal sent before the wait would have been lost.', ref: 'L12 p.18', lvl: 1, lab: true }),
    SIM(12, 'bounded buffer sem', 'Wrong order in `put`: `sem_wait(&mutex); sem_wait(&empty);`. `get` does `sem_wait(&full); sem_wait(&mutex);`. The buffer holds 2 items (capacity 2). A producer runs until it blocks, then a consumer runs until it blocks. Give the final values (queue-based semaphore). Where a value is negative, enter its absolute value.', {
      text: 'Initially: mutex = 1, empty = 0, full = 2',
    }, [
      { label: '|mutex| (it ends negative)', ans: 1, kind: 'num' },
      { label: '|empty| (it ends negative)', ans: 1, kind: 'num' },
      { label: 'full', ans: 1, kind: 'num' },
      { label: 'Can either thread ever continue without outside help? (yes / no)', ans: 'no|n', kind: 'text' },
    ], { id: 'sim:12:180128e', steps: 'Producer wait(mutex): mutex = 0, passes.\nProducer wait(empty): empty = -1, blocks while holding mutex.\nConsumer wait(full): full = 1, passes.\nConsumer wait(mutex): mutex = -1, blocks.\nThe only post(empty) lies after the consumer\'s mutex wait: deadlock.', ref: 'L12 p.16, p.19', lvl: 3, lab: true }),
  ]);

  /* ============================== generated: queue-based semaphore trace ============================== */
  QZ.gens.l12_semTrace = () => {
    for (;;) {
      const init = R(0, 2); let v = init; const Q = []; const ev = []; const log = []; let first = null;
      const T = ['T1', 'T2', 'T3', 'T4', 'T5'];
      for (let i = 0; i < 8; i++) {
        const free = T.filter(t => !Q.includes(t));
        if (!free.length) break;
        const t = pick(free);
        if (Math.random() < 0.6) {
          v--; ev.push(`${i + 1}. ${t} calls wait(S)`);
          if (v < 0) { Q.push(t); log.push(`${i + 1}. ${t} wait: S = ${v} < 0, ${t} blocks; queue = [${Q.join(', ')}]`); }
          else log.push(`${i + 1}. ${t} wait: S = ${v}, passes; queue = [${Q.join(', ')}]`);
        } else {
          v++; ev.push(`${i + 1}. ${t} calls signal(S)`);
          if (v <= 0) { const w = Q.shift(); if (!first) first = w; log.push(`${i + 1}. ${t} signal: S = ${v} <= 0, wake ${w}; queue = [${Q.join(', ')}]`); }
          else log.push(`${i + 1}. ${t} signal: S = ${v}, nobody to wake; queue = []`);
        }
      }
      if (!first || ev.length < 8) continue;
      return {
        kind: 'sim', q: 'Queue-based semaphore: wait = `S--; if (S < 0) block`, signal = `S++; if (S <= 0) wake one`. Assume the queue is FIFO and the calls happen in the order listed. List thread names in increasing number order, e.g. T2,T4 (or none).',
        state: { text: `Initial value of S = ${init}\n` + ev.join('\n') },
        fields: [
          { label: 'Final S (may be negative)', ans: v, kind: 'num' },
          { label: 'First thread that is woken up', ans: first, kind: 'text' },
          { label: 'Threads still blocked at the end', ans: list(byNum(Q)), kind: 'text' },
        ],
        steps: log.join('\n') + `\n-> final S = ${v}; blocked: ${list(byNum(Q))}`,
      };
    }
  };
  QZ.GEN_LABEL.l12_semTrace = 'semaphore value / blocked-thread trace';

  /* ============================== generated: queue-based vs mutex+CV semaphore ============================== */
  QZ.gens.l12_semCompare = () => {
    for (;;) {
      const init = R(0, 2), target = pick([-3, -2, -1, 1, 2, 3]), n = R(6, 8);
      const diff = init - target; // waits - posts
      if ((n + diff) % 2) continue;
      const w = (n + diff) / 2, p = n - w;
      if (w < 1 || p < 1) continue;
      const ops = Array(w).fill('wait').concat(Array(p).fill('post'));
      for (let i = ops.length - 1; i > 0; i--) { const j = R(0, i); [ops[i], ops[j]] = [ops[j], ops[i]]; }
      let a = init, ab = 0, v = init, bb = 0; const log = [];
      ops.forEach((op, i) => {
        let note = '';
        if (op === 'wait') {
          a--; if (a < 0) ab++;
          if (v <= 0) { bb++; note = 'caller sleeps (both versions)'; } else { v--; note = 'caller passes'; }
        } else {
          a++; if (a <= 0) ab--;
          v++; if (bb > 0) { bb--; v--; note = 'one sleeper wakes; in B it runs v--'; } else note = 'nobody waiting';
        }
        log.push(`${i + 1}. ${op}: A value = ${a} (blocked ${ab}), B v = ${v} (blocked ${bb}) - ${note}`);
      });
      return {
        kind: 'sim', q: 'The same calls are applied to semaphore A (queue-based: decrement first, block if negative) and semaphore B (mutex + CV: `while (v <= 0) cond_wait; v--` / `v++; cond_signal`). Each wait is by a new thread. A woken thread finishes its call before the next listed call; no other wakeups occur.',
        state: { text: `Both start at ${init}\n` + ops.map((o, i) => `${i + 1}. ${o}`).join('\n') },
        fields: [
          { label: 'A: final value (may be negative)', ans: a, kind: 'num' },
          { label: 'B: final v', ans: v, kind: 'num' },
          { label: 'Number of threads still blocked (same for A and B)', ans: bb, kind: 'num' },
        ],
        steps: log.join('\n') + `\n-> B never goes negative; A's negative magnitude counts the waiters.`,
      };
    }
  };
  QZ.GEN_LABEL.l12_semCompare = 'two semaphore implementations side by side';

  /* ============================== generated: bounded buffer with semaphores ============================== */
  QZ.gens.l12_bbSem = () => {
    for (;;) {
      const N = R(1, 3); let empty = N, full = 0, items = 0, wakes = 0, np = 0, nc = 0;
      const eq = [], fq = [], calls = [], log = [];
      const snap = () => `empty = ${empty}, full = ${full}, items = ${items}`;
      const doPut = p => {
        items++; full++; log.push(`   ${p} inserts and posts full: ${snap()}`);
        if (full <= 0) { const c = fq.shift(); wakes++; log.push(`   ${c} is woken`); doGet(c); }
      };
      const doGet = c => {
        items--; empty++; log.push(`   ${c} removes and posts empty: ${snap()}`);
        if (empty <= 0) { const p = eq.shift(); wakes++; log.push(`   ${p} is woken`); doPut(p); }
      };
      const bias = pick([0.3, 0.7]), len = R(6, 7);
      for (let i = 0; i < len; i++) {
        const isPut = Math.random() < (i < 3 ? bias : 1 - bias);
        if (isPut) {
          const p = 'P' + (++np); calls.push(`${i + 1}. ${p} calls put()`);
          empty--; log.push(`${i + 1}. ${p}: wait(empty) -> empty = ${empty}${empty < 0 ? ', blocks' : ''}`);
          if (empty < 0) eq.push(p); else doPut(p);
        } else {
          const c = 'C' + (++nc); calls.push(`${i + 1}. ${c} calls get()`);
          full--; log.push(`${i + 1}. ${c}: wait(full) -> full = ${full}${full < 0 ? ', blocks' : ''}`);
          if (full < 0) fq.push(c); else doGet(c);
        }
      }
      if (!wakes) continue;
      const blocked = eq.concat(fq);
      return {
        kind: 'sim', q: 'Semaphore bounded buffer (put: wait(empty), wait(mutex), insert, post(mutex), post(full); get is the mirror image). Queue-based semaphores with FIFO queues. A call runs until it finishes or blocks, and any thread it wakes finishes before the next listed call. Give the state after all calls.',
        state: { text: `Capacity N = ${N}; initially empty = ${N}, full = 0, mutex = 1, buffer has no items\n` + calls.join('\n') },
        fields: [
          { label: 'Number of items in the buffer', ans: items, kind: 'num' },
          { label: 'Value of empty (may be negative)', ans: empty, kind: 'num' },
          { label: 'Value of full (may be negative)', ans: full, kind: 'num' },
          { label: 'Threads still blocked, in number order (e.g. P2,P3 or none)', ans: list(byNum(blocked)), kind: 'text' },
        ],
        steps: log.join('\n') + `\n-> final: ${snap()}; blocked: ${list(byNum(blocked))}. (mutex is back to 1: nobody sleeps inside the critical section.)`,
      };
    }
  };
  QZ.GEN_LABEL.l12_bbSem = 'bounded buffer with semaphores trace';

  /* ============================== generated: CV signal / wait / broadcast ============================== */
  QZ.gens.l12_cvTrace = () => {
    for (;;) {
      const ev = [], log = []; let q = [], nw = 0, lost = 0, ret = 0, eff = 0, bc = 0;
      for (let i = 0; i < 8; i++) {
        const x = Math.random();
        if (x < 0.52) { const t = 'T' + (++nw); q.push(t); ev.push(`${i + 1}. ${t} locks m and calls cond_wait(&cv, &m)`); log.push(`${i + 1}. ${t} sleeps; queue = [${q.join(', ')}]`); }
        else {
          const all = x > 0.85; if (all) bc++;
          const name = all ? 'cond_broadcast' : 'cond_signal';
          ev.push(`${i + 1}. Thread S: lock; ${name}(&cv); unlock`);
          if (!q.length) { lost++; log.push(`${i + 1}. ${name}: queue empty, no effect`); }
          else { const woken = all ? q.splice(0) : [q.shift()]; ret += woken.length; eff++; log.push(`${i + 1}. ${name}: wakes ${woken.join(', ')}, returning from cond_wait; queue = [${q.join(', ')}]`); }
        }
      }
      if (!lost || !eff || !bc || nw < 3) continue;
      return {
        kind: 'sim', q: 'All threads share mutex m and condition variable cv; no condition is rechecked in a loop. Assume a FIFO wait queue, no other wakeups, and that every woken thread reacquires m and returns before the next event.',
        state: { text: ev.join('\n') },
        fields: [
          { label: 'signal/broadcast calls that had no effect', ans: lost, kind: 'num' },
          { label: 'Number of threads that returned from cond_wait', ans: ret, kind: 'num' },
          { label: 'Threads still sleeping, in number order (e.g. T3,T4 or none)', ans: list(q), kind: 'text' },
        ],
        steps: log.join('\n') + `\n-> ${lost} lost call(s), ${ret} return(s), sleeping: ${list(q)}. The CV never remembers a signal.`,
      };
    }
  };
  QZ.GEN_LABEL.l12_cvTrace = 'CV signal / broadcast / wait trace';

  /* ============================== generated: CV vs semaphore on the same events ============================== */
  QZ.gens.l12_cvVsSem = () => {
    for (;;) {
      const ev = [], log = []; let cvq = 0, s = 0, nw = 0;
      const n = R(6, 8);
      for (let i = 0; i < n; i++) {
        const isWait = Math.random() < (i < 2 ? 0.25 : 0.6);
        if (isWait) {
          nw++; cvq++; s--;
          ev.push(`${i + 1}. A new thread waits`);
          log.push(`${i + 1}. wait: CV sleepers = ${cvq}; semaphore = ${s} (${s < 0 ? 'caller blocks' : 'caller passes'})`);
        } else {
          const had = cvq > 0; if (had) cvq--; s++;
          ev.push(`${i + 1}. A signal is sent`);
          log.push(`${i + 1}. signal: ${had ? 'CV wakes one' : 'CV signal is lost'}, CV sleepers = ${cvq}; semaphore = ${s}${s <= 0 ? ' (wakes one)' : ' (stored)'}`);
        }
      }
      const sb = Math.max(0, -s);
      if (cvq === sb || nw < 2) continue;
      return {
        kind: 'sim', q: 'Run the same events twice: (1) on a condition variable, where each wait is lock; cond_wait and each signal is lock; cond_signal; unlock, with no state variable; (2) on a semaphore initialized to 0 (wait = sem_wait, signal = sem_post). No other wakeups occur.',
        state: { text: ev.join('\n') },
        fields: [
          { label: 'Condition variable version: threads still blocked', ans: cvq, kind: 'num' },
          { label: 'Semaphore version: threads still blocked', ans: sb, kind: 'num' },
          { label: 'Semaphore version: sem_wait calls that have completed', ans: nw - sb, kind: 'num' },
        ],
        steps: log.join('\n') + `\n-> CV: ${cvq} blocked; semaphore: ${sb} blocked, ${nw - sb} of ${nw} waits completed. Early signals are lost by the CV but kept in the semaphore value.`,
      };
    }
  };
  QZ.GEN_LABEL.l12_cvVsSem = 'CV vs semaphore: lost signals';

  /* ============================== generated: lock-only bounded buffer ============================== */
  QZ.gens.l12_lockOnly = () => {
    for (;;) {
      const MAX = R(2, 3), buf = [], ev = [], log = [], got = [], dropped = []; let n = 0, nulls = 0;
      const bias = pick([0.8, 0.65]);
      for (let i = 0; i < 9; i++) {
        const isPut = Math.random() < (i === 0 ? 0.3 : bias);
        if (isPut) {
          const x = 'ABCDEFGHI'[n++]; ev.push(`${i + 1}. put(${x})`);
          if (buf.length < MAX) { buf.push(x); log.push(`${i + 1}. put(${x}): stored; count = ${buf.length}, buffer [${buf.join(' ')}]`); }
          else { dropped.push(x); log.push(`${i + 1}. put(${x}): full, item dropped; count = ${buf.length}, buffer [${buf.join(' ')}]`); }
        } else {
          ev.push(`${i + 1}. get()`);
          const x = buf.length ? buf.shift() : 'NULL'; got.push(x); if (x === 'NULL') nulls++;
          log.push(`${i + 1}. get(): returns ${x}; count = ${buf.length}, buffer [${buf.join(' ')}]`);
        }
      }
      if (!dropped.length || !nulls || got.length === nulls) continue;
      return {
        kind: 'sim', q: 'Lock-only buffer: put(item) stores the item only if `count < MAX`; get() removes the oldest item only if `count > 0`, otherwise returns NULL. Each call holds the lock for its whole body; calls happen in the order listed.',
        state: { text: `MAX = ${MAX}, initially empty\n` + ev.join('\n') },
        fields: [
          { label: 'Return values of all get() calls, in order (comma separated, use NULL)', ans: got.join(','), kind: 'text' },
          { label: 'Items that were dropped, in order (comma separated)', ans: dropped.join(','), kind: 'text' },
          { label: 'Final count', ans: buf.length, kind: 'num' },
        ],
        steps: log.join('\n') + `\n-> nothing ever waits: a full put loses the item and an empty get returns NULL.`,
      };
    }
  };
  QZ.GEN_LABEL.l12_lockOnly = 'lock-only bounded buffer trace';

  QZ.add([
    G(12, 'semaphore impl', 'l12_semTrace', { id: 'gen:12:468b0n', ref: 'L12 p.16', lvl: 2, lab: true }),
    G(12, 'sem vs CV', 'l12_semCompare', { id: 'gen:12:1nw5tcv', ref: 'L12 p.16, p.20', lvl: 3, lab: true }),
    G(12, 'bounded buffer sem', 'l12_bbSem', { id: 'gen:12:gvm2e4', ref: 'L12 p.19', lvl: 3, lab: true }),
    G(12, 'condition variable', 'l12_cvTrace', { id: 'gen:12:hm85mj', ref: 'L12 p.7, p.9', lvl: 2 }),
    G(12, 'memoryless', 'l12_cvVsSem', { id: 'gen:12:hnnfru', ref: 'L12 p.9, p.18', lvl: 2 }),
    G(12, 'producer-consumer', 'l12_lockOnly', { id: 'gen:12:10ywb0e', ref: 'L12 p.4', lvl: 1 }),
  ]);
})();
