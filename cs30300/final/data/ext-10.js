/* Lecture 10 extension: ORDER / MATCH / SIM items (practice only) for CPU scheduling. */
(function () {
  const { O, X, SIM, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sum = a => a.reduce((x, y) => x + y, 0);
  const avg = a => sum(a) / a.length;
  const NAMES = ['A', 'B', 'C', 'D', 'E'];
  const num = (label, ans, unit) => (unit ? { label, ans, kind: 'num', unit } : { label, ans, kind: 'num' });
  const jobTable = jobs => ({ head: ['Job', 'Arrival', 'Run time'], rows: jobs.map(j => [j.n, j.a, j.len]) });

  /* ============================== static ORDER / MATCH / SIM ============================== */
  QZ.add([
    O(10, 'mechanism', 'The scheduler has been invoked. Recall the three steps of the scheduling mechanism in order.', [
      'Pick a task from the run queue according to the scheduling algorithm',
      'Kick the running task out of the CPU',
      'Make the selected task run on the CPU',
    ], { id: 'order:10:15ualxe', mode: 'recall', distract: ['Delete every unselected task from the run queue', 'Wait for the running task to finish its whole job', 'Ask the selected task how long it will run'], why: 'Only the first step depends on the policy. The switch happens only when the selected task differs from the running one.', ref: 'L10 p.6', lvl: 1, lab: true }),
    O(10, 'rr', 'Jobs are waiting in a round-robin run queue. Recall what happens, in order, during one turn of job J that does not finish in this turn.', [
      'J is taken from the front of the run queue',
      'J runs on the CPU for one time slice',
      'The time slice of J expires',
      'J goes to the back of the circular queue and the next job is switched in',
    ], { id: 'order:10:1u3rinz', mode: 'recall', distract: ['J is moved to the front of the queue so it can finish', 'J is removed from the system', 'The scheduler picks the job with the shortest remaining time'], why: 'RR cycles through a circular FIFO queue and never looks at job lengths.', ref: 'L10 p.19', lvl: 1, lab: true }),
    O(10, 'stcf', 'Under STCF, a new job enters while another job is running and the new one turns out to have the least time left. Put the events in order.', [
      'The new job enters the system',
      'The scheduler determines the remaining time of the existing jobs and of the new job',
      'The job with the least time left (here the new one) is selected',
      'The running job is preempted and the selected job runs',
    ], { id: 'order:10:jvvjuj', mode: 'order', why: 'The comparison uses remaining times, and only then can the scheduler decide to preempt.', ref: 'L10 p.15', lvl: 1 }),
    O(10, 'development', 'Put the steps of the development of scheduling ideas in the order they build on each other (from the simplest setting to the general one).', [
      'FIFO under all five workload assumptions',
      'Jobs differ in length: the convoy effect motivates SJF',
      'Jobs arrive at different times: preemption is added to give STCF',
      'Response time becomes a goal: round robin',
      'Jobs perform I/O: treat each CPU burst as a job',
      'Run times are unknown: MLFQ learns from observed behavior',
    ], { id: 'order:10:lqrweg', mode: 'order', why: 'Assumptions are relaxed one at a time: equal length, simultaneous arrival, (new metric), no I/O, and finally known run time.', ref: 'L10 p.7-27', lvl: 2 }),
    O(10, 'states', 'A new process is admitted, runs, reads from disk once, runs again and exits (no other preemption). Put its transitions in order.', [
      'New to Ready: the process is admitted',
      'Ready to Running: first dispatch by the scheduler',
      'Running to Waiting: it requests disk I/O',
      'Waiting to Ready: the I/O completes',
      'Ready to Running: second dispatch',
      'Running to Terminated: it calls exit',
    ], { id: 'order:10:1ecjlem', mode: 'order', why: 'After I/O completion the process has to be dispatched again; there is no direct Waiting to Running transition.', ref: 'L10 p.9', lvl: 1 }),
    O(10, 'mlfq', 'A job that only computes is alone in a three-queue MLFQ with priority boost. Recall its life in order, from arrival until just after the first boost (the boost comes after it reached the bottom).', [
      'It is placed in the highest queue',
      'It uses up its allotment there and moves down to the middle queue',
      'It uses up its allotment there and moves down to the lowest queue',
      'The period S elapses and it is moved back to the highest queue',
    ], { id: 'order:10:ybw99j', mode: 'recall', distract: ['It is placed in the lowest queue because its length is unknown', 'It moves up one queue for using the whole allotment', 'The boost terminates jobs in the lowest queue'], why: 'Rule 3 (enter at the top), Rule 4 (demote on used-up allotment), Rule 5 (boost).', ref: 'L10 p.28-33', lvl: 1 }),

    X(10, 'metrics and terms', 'Match each term with its meaning.', [
      ['Turnaround time', 'Completion time minus arrival time'],
      ['Response time', 'First-run time minus arrival time'],
      ['Convoy effect', 'Short jobs queue up behind a long one, inflating the average'],
      ['Starvation', 'A job may never get to run'],
      ['Time slice', 'Interval a job may run before round robin switches to the next'],
    ], { id: 'match:10:1ux7gpg', why: 'The two time metrics share the starting point (arrival) but end at different moments.', ref: 'L10 p.7-19', lvl: 1 }),
    X(10, 'algorithms', 'Match each scheduling algorithm with its selection rule.', [
      ['FIFO', 'Serve jobs in arrival order'],
      ['SJF', 'Pick the shortest job and let it run to completion'],
      ['STCF', 'Pick the job with the least time left, preempting if needed'],
      ['Round robin', 'Rotate through a circular queue, one time slice each'],
      ['Static priority', 'Pick the job whose fixed priority value is highest'],
    ], { id: 'match:10:5oi47r', why: 'SJF and STCF differ exactly in preemption (total length once started vs. remaining time at each arrival).', ref: 'L10 p.11-22', lvl: 1 }),
    X(10, 'weaknesses', 'Match each scheduler with the weakness most specific to it.', [
      ['FIFO', 'With a long job first, jobs that all arrived together still pile up behind it'],
      ['SJF', 'Picks by length when jobs arrive together, but a short late arrival is stuck behind a running long job'],
      ['STCF', 'Preempts well, yet a stream of short arrivals can keep a long job from ever finishing'],
      ['Round robin', 'Interleaving delays completions, so average turnaround is typically high'],
    ], { id: 'match:10:1i5i61s', why: 'Each weakness motivates the next idea or shows the price paid for response time.', ref: 'L10 p.12-20', lvl: 2 }),
    X(10, 'assumptions', 'Match each relaxed workload assumption with the consequence discussed for it.', [
      ['Jobs no longer have equal run time', 'FIFO shows the convoy effect'],
      ['Jobs may arrive at any time', 'SJF can leave a short job behind a running long one'],
      ['Jobs may perform I/O', 'Each CPU burst is treated as its own job'],
      ['Run times are no longer known', 'The scheduler must learn from past behavior'],
    ], { id: 'match:10:17qb65s', why: 'Relaxing assumptions one by one drives the design from FIFO toward MLFQ.', ref: 'L10 p.12-25', lvl: 2 }),
    X(10, 'priority view', 'View each scheduler as a form of priority scheduling. Match it with what acts as the priority.', [
      ['SJF', 'The length of the job (shorter ranks higher)'],
      ['STCF', 'The remaining run time (less ranks higher)'],
      ['FIFO', 'Nothing: no priority is used'],
      ['Static priority', 'A value attached to each job that does not change'],
      ['MLFQ', 'A level that changes with observed behavior'],
    ], { id: 'match:10:8z06vf', why: 'The algorithms differ mainly in where the priority comes from and whether it changes.', ref: 'L10 p.22-27', lvl: 2 }),
    X(10, 'time slice', 'Match each time-slice choice and aspect with its effect.', [
      ['Short slice, advantage', 'Better response time'],
      ['Short slice, disadvantage', 'Context-switching cost dominates performance'],
      ['Long slice, advantage', 'Switching cost is amortized'],
      ['Long slice, disadvantage', 'Worse response time'],
    ], { id: 'match:10:15gev40', why: 'The slice length is a trade-off between responsiveness and overhead.', ref: 'L10 p.21', lvl: 1, lab: true }),
    X(10, 'mlfq rules', 'Match each MLFQ rule (final version) with what it says.', [
      ['Rule 1', 'A job with higher priority runs and the lower one does not'],
      ['Rule 2', 'Jobs of equal priority run in round robin'],
      ['Rule 3', 'An entering job goes to the topmost queue'],
      ['Rule 4', 'Using up the allotment at a level lowers the priority'],
      ['Rule 5', 'After period S every job moves to the topmost queue'],
    ], { id: 'match:10:15u59nu', why: 'Rules 1-2 choose who runs; rules 3-5 decide how priorities change.', ref: 'L10 p.34', lvl: 1 }),

    SIM(10, 'context switch', 'The scheduler is invoked five times on one CPU. For each invocation the table shows the task running at that moment and the task the algorithm selects.', { table: { head: ['Invocation', 'Running', 'Selected'], rows: [[1, 'T1', 'T1'], [2, 'T1', 'T2'], [3, 'T2', 'T2'], [4, 'T2', 'T3'], [5, 'T3', 'T1']] } }, [
      { label: 'Number of context switches', ans: 3, kind: 'num' },
      { label: 'Invocations with no context switch (list the numbers)', ans: '1,3|1 and 3', kind: 'text' },
    ], { id: 'sim:10:1ndylig', steps: '1: T1 = T1, no switch\n2: T1 -> T2, switch (1)\n3: T2 = T2, no switch\n4: T2 -> T3, switch (2)\n5: T3 -> T1, switch (3)\nA context switch happens only when the running task differs from the selected one.', ref: 'L10 p.6', lvl: 1, lab: true }),
    SIM(10, 'states', 'One CPU, round robin with a FIFO ready queue. A process that becomes ready joins the back of the queue and does not preempt the running one. Initially P is running, Q is ready and R is blocked on disk. Events in order: (1) the disk I/O of R completes, (2) the time slice of P is exhausted, (3) the process that is now running issues a disk read.', { text: 'Start: Running = P, ready queue = [Q], Blocked = {R}' }, [
      { label: 'State of P at the end', ans: 'Ready', kind: 'text' },
      { label: 'State of Q at the end', ans: 'Blocked|waiting', kind: 'text' },
      { label: 'State of R at the end', ans: 'Running', kind: 'text' },
    ], { id: 'sim:10:1msifra', steps: '(1) R: Blocked -> Ready, queue [Q, R], P keeps running\n(2) P: Running -> Ready, Q is dispatched, queue [R, P]\n(3) Q: Running -> Blocked, R is dispatched, queue [P]\nResult: P Ready, Q Blocked, R Running.', ref: 'L10 p.5', lvl: 3 }),
    SIM(10, 'priority', 'Preemptive static priority scheduling on one CPU, no I/O. A larger number means higher priority.', { table: { head: ['Job', 'Arrival', 'Run time', 'Priority'], rows: [['A', 0, 8, 2], ['B', 2, 4, 3], ['C', 3, 3, 1], ['D', 4, 2, 4]] } }, [
      { label: 'Completion time of D', ans: 6, kind: 'num' },
      { label: 'Completion time of B', ans: 8, kind: 'num' },
      { label: 'Completion time of A', ans: 14, kind: 'num' },
      { label: 'Response time of C', ans: 11, kind: 'num' },
    ], { id: 'sim:10:1ocy4dg', steps: '0-2: A runs (6 left)\n2-4: B (higher) preempts A; B has 2 left\n4-6: D (highest) preempts B and finishes at 6\n6-8: B finishes at 8\n8-14: A finishes at 14\n14-17: C first runs at 14, so response = 14 - 3 = 11.', ref: 'L10 p.22', lvl: 3 }),
  ]);

  /* ============================== generated: FIFO vs SJF, simultaneous arrival ============================== */
  QZ.gens.l10_fifo = () => {
    for (;;) {
      const lens = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]).slice(0, 3);
      lens.push(R(30, 60)); const order = shuffle(lens);
      if (order.indexOf(Math.max(...order)) > 1) continue;
      const jobs = order.map((len, i) => ({ n: NAMES[i], len }));
      const sched = list => { let t = 0; return list.map(j => { const s = t; t += j.len; return { n: j.n, s, f: t }; }); };
      const f = sched(jobs), s = sched(jobs.slice().sort((a, b) => a.len - b.len));
      const line = r => r.map(x => `${x.n} ${x.s}-${x.f}`).join(', ');
      return {
        kind: 'sim', q: 'All four jobs arrive at t = 0 and are queued in the order A, B, C, D. No I/O, switching costs nothing. Compare FIFO and SJF.',
        state: { table: { head: ['Job', 'Run time (s)'], rows: jobs.map(j => [j.n, j.len]) } },
        fields: [
          num('FIFO average turnaround time', avg(f.map(x => x.f)), 's'),
          num('FIFO average response time', avg(f.map(x => x.s)), 's'),
          num('SJF average turnaround time', avg(s.map(x => x.f)), 's'),
          num('SJF average response time', avg(s.map(x => x.s)), 's'),
        ],
        steps: `FIFO: ${line(f)}\n  turnaround (${f.map(x => x.f).join(' + ')}) / 4 = ${avg(f.map(x => x.f))}\n  response (${f.map(x => x.s).join(' + ')}) / 4 = ${avg(f.map(x => x.s))}\nSJF: ${line(s)}\n  turnaround (${s.map(x => x.f).join(' + ')}) / 4 = ${avg(s.map(x => x.f))}\n  response (${s.map(x => x.s).join(' + ')}) / 4 = ${avg(s.map(x => x.s))}\nUnder FIFO the short jobs wait behind the long one (convoy effect).`,
      };
    }
  };
  QZ.GEN_LABEL.l10_fifo = 'FIFO vs SJF (same arrival)';

  /* shared single-CPU simulator for SJF / STCF with arrivals; returns null on ties or idle time */
  function simulate(jobs, preemptive) {
    const rem = {}, first = {}, fin = {}, log = [], segs = [], done = [];
    jobs.forEach(j => { rem[j.n] = j.len; });
    let t = 0, cur = null, preempts = 0;
    while (done.length < jobs.length) {
      const arrived = jobs.filter(j => j.a === t);
      const ready = jobs.filter(j => j.a <= t && rem[j.n] > 0);
      if (!ready.length) return null;
      const free = cur === null || rem[cur] === 0;
      if (free || (preemptive && arrived.length)) {
        const min = Math.min(...ready.map(j => rem[j.n]));
        const best = ready.filter(j => rem[j.n] === min);
        if (best.length > 1) return null;
        const sel = best[0].n;
        if (!free && sel !== cur) preempts++;
        log.push(`t=${t}: ready {${ready.map(j => `${j.n}:${rem[j.n]}`).join(', ')}} (remaining) -> ${!free && sel === cur ? 'keep' : 'run'} ${sel}`);
        cur = sel;
      }
      if (first[cur] === undefined) first[cur] = t;
      const last = segs[segs.length - 1];
      if (last && last.n === cur) last.e = t + 1; else segs.push({ n: cur, s: t, e: t + 1 });
      rem[cur]--; t++;
      if (rem[cur] === 0) {
        if (jobs.some(j => j.a === t)) return null;
        fin[cur] = t; done.push(cur);
      }
    }
    return { first, fin, log, segs, done, preempts };
  }
  const metricLines = (jobs, r) => `turnaround: ${jobs.map(j => `${j.n} ${r.fin[j.n]}-${j.a}=${r.fin[j.n] - j.a}`).join(', ')} -> average ${avg(jobs.map(j => r.fin[j.n] - j.a))}\nresponse: ${jobs.map(j => `${j.n} ${r.first[j.n]}-${j.a}=${r.first[j.n] - j.a}`).join(', ')} -> average ${avg(jobs.map(j => r.first[j.n] - j.a))}`;
  const makeJobs = () => {
    const arr = [0].concat(shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((a, b) => a - b));
    return arr.map((a, i) => ({ n: NAMES[i], a, len: i === 0 ? R(7, 10) : R(1, 6) }));
  };

  /* ============================== generated: non-preemptive SJF with arrivals ============================== */
  QZ.gens.l10_sjf = () => {
    for (;;) {
      const jobs = makeJobs(); const r = simulate(jobs, false);
      if (!r || r.done.join('') === 'ABCD') continue;
      return {
        kind: 'sim', q: 'Schedule these jobs with non-preemptive SJF (time in ms, no I/O, switching costs nothing).',
        state: { table: jobTable(jobs) },
        fields: [
          { label: 'Order in which the jobs run (e.g. ABCD)', ans: r.done.join(''), kind: 'text' },
          num('Average turnaround time', avg(jobs.map(j => r.fin[j.n] - j.a)), 'ms'),
          num('Average response time', avg(jobs.map(j => r.first[j.n] - j.a)), 'ms'),
        ],
        steps: `Decisions are made only when the CPU becomes free.\n${r.log.join('\n')}\nTimeline: ${r.segs.map(s => `${s.n} ${s.s}-${s.e}`).join(', ')}\n${metricLines(jobs, r)}`,
      };
    }
  };
  QZ.GEN_LABEL.l10_sjf = 'SJF with late arrivals';

  /* ============================== generated: STCF timeline ============================== */
  QZ.gens.l10_stcf = () => {
    for (;;) {
      const jobs = makeJobs(); const r = simulate(jobs, true);
      if (!r || r.preempts < 1) continue;
      const j = pick(jobs.slice(1));
      const running = r.segs.find(s => s.s <= j.a && j.a < s.e).n;
      return {
        kind: 'sim', q: 'Schedule these jobs with STCF (time in ms, no I/O, switching costs nothing).',
        state: { table: jobTable(jobs) },
        fields: [
          { label: `Job that runs right after t = ${j.a} (the arrival of ${j.n})`, ans: running, kind: 'text' },
          { label: 'Order in which the jobs complete (e.g. ABCD)', ans: r.done.join(''), kind: 'text' },
          num('Completion time of A', r.fin.A, 'ms'),
          num('Average turnaround time', avg(jobs.map(x => r.fin[x.n] - x.a)), 'ms'),
          num('Average response time', avg(jobs.map(x => r.first[x.n] - x.a)), 'ms'),
        ],
        steps: `Decisions are made at each arrival and completion; the least remaining time wins.\n${r.log.join('\n')}\nTimeline: ${r.segs.map(s => `${s.n} ${s.s}-${s.e}`).join(', ')}\n${metricLines(jobs, r)}`,
      };
    }
  };
  QZ.GEN_LABEL.l10_stcf = 'STCF timeline';

  /* ============================== generated: round robin ============================== */
  QZ.gens.l10_rr = () => {
    for (;;) {
      const q = R(2, 4), n = pick([3, 4, 4]);
      const jobs = Array.from({ length: n }, (_, i) => ({ n: NAMES[i], len: R(2, 11) }));
      if (jobs.filter(j => j.len > q).length < 2) continue;
      const rem = {}, first = {}, fin = {}, lines = []; jobs.forEach(j => { rem[j.n] = j.len; });
      const queue = jobs.map(j => j.n); let t = 0;
      while (queue.length) {
        const x = queue.shift(), d = Math.min(q, rem[x]);
        if (first[x] === undefined) first[x] = t;
        rem[x] -= d;
        if (rem[x] > 0) queue.push(x);
        lines.push(`${t}-${t + d}: ${x} (left ${rem[x]}${rem[x] ? '' : ', done'}); queue now [${queue.join(' ')}]`);
        t += d; if (!rem[x]) fin[x] = t;
      }
      const last = jobs.map(j => j.n).sort((a, b) => fin[a] - fin[b]);
      const target = pick(jobs).n;
      const T = jobs.map(j => fin[j.n]), Rs = jobs.map(j => first[j.n]);
      return {
        kind: 'sim', q: `Round robin with a time slice of ${q} ms. All jobs arrive at t = 0 in alphabetical order; a job that finishes early releases the CPU at once; switching costs nothing.`,
        state: { table: { head: ['Job', 'Run time (ms)'], rows: jobs.map(j => [j.n, j.len]) } },
        fields: [
          { label: 'Order in which the jobs complete (e.g. ABC)', ans: last.join(''), kind: 'text' },
          num(`Completion time of ${target}`, fin[target], 'ms'),
          { label: 'Average response time (2 decimals)', ans: Math.round(avg(Rs) * 100) / 100, kind: 'num', unit: 'ms', tol: 0.003 },
          { label: 'Average turnaround time (2 decimals)', ans: Math.round(avg(T) * 100) / 100, kind: 'num', unit: 'ms', tol: 0.003 },
        ],
        steps: `${lines.join('\n')}\nresponse (${Rs.join(' + ')}) / ${n} = ${+avg(Rs).toFixed(2)}\nturnaround (${T.join(' + ')}) / ${n} = ${+avg(T).toFixed(2)}`,
      };
    }
  };
  QZ.GEN_LABEL.l10_rr = 'Round-robin trace';

  /* ============================== generated: SJF vs RR with equal jobs ============================== */
  QZ.gens.l10_vs = () => {
    const n = R(3, 5), q = pick([2, 4, 6, 10]), k = R(2, 5), len = q * k;
    const names = NAMES.slice(0, n);
    const sT = names.map((_, i) => (i + 1) * len), sR = names.map((_, i) => i * len);
    const rT = names.map((_, i) => (k - 1) * n * q + (i + 1) * q), rR = names.map((_, i) => i * q);
    return {
      kind: 'sim', q: `Jobs ${names.join(', ')}, each needing ${len} s, arrive at t = 0 in that order (SJF breaks ties in that order). Round robin uses a ${q} s time slice; switching costs nothing.`,
      state: { text: `${n} jobs x ${len} s, RR slice = ${q} s` },
      fields: [
        num('SJF average turnaround time', avg(sT), 's'),
        num('SJF average response time', avg(sR), 's'),
        num('RR average turnaround time', avg(rT), 's'),
        num('RR average response time', avg(rR), 's'),
      ],
      steps: `SJF: jobs run one after another. completions ${sT.join(', ')} -> turnaround ${avg(sT)}; first runs ${sR.join(', ')} -> response ${avg(sR)}\nRR: each round lasts ${n} x ${q} = ${n * q} s and each job needs ${k} rounds. first runs ${rR.join(', ')} -> response ${avg(rR)}\nIn the last round (starting at ${(k - 1) * n * q}) the jobs complete at ${rT.join(', ')} -> turnaround ${avg(rT)}\nRR wins on response time and loses on turnaround time.`,
    };
  };
  QZ.GEN_LABEL.l10_vs = 'SJF vs round robin';

  /* ============================== generated: I/O-aware STCF ============================== */
  QZ.gens.l10_io = () => {
    const k = R(2, 4), c = R(2, 6) * 2, d = R(3, 8) * 2;
    const lb = Math.max(k * d + c, k * c) + R(1, 8) * 2;
    let t = 0, left = lb; const lines = [];
    for (let i = 1; i <= k; i++) {
      lines.push(`${t}-${t + c}: A CPU burst ${i}${i > 1 ? ' (preempts B)' : ''}`);
      t += c;
      const run = Math.min(d, left); left -= run;
      lines.push(`${t}-${t + d}: A does disk I/O, B runs (B left ${left})`);
      t += d;
    }
    const aDone = t; const bDone = t + left; lines.push(`${t}-${bDone}: B runs alone and finishes`);
    return {
      kind: 'sim', q: 'Compare STCF that treats job A as one job (by its total CPU time; B does not get the CPU until A has completely finished) with I/O-aware STCF that treats each CPU burst of A as an independent job. One CPU, switching costs nothing.',
      state: { text: `Both arrive at t = 0.\nA: ${k} repetitions of (${c} ms CPU, then ${d} ms disk I/O); A ends when its last I/O ends.\nB: ${lb} ms of CPU only.` },
      fields: [
        num('Completion time of B, A treated as one job', aDone + lb, 'ms'),
        num('CPU idle time before B starts, A treated as one job', k * d, 'ms'),
        num('Completion time of B, I/O-aware STCF', bDone, 'ms'),
        num('Completion time of A, I/O-aware STCF', aDone, 'ms'),
      ],
      steps: `One job: A occupies 0-${aDone} (CPU idle during its ${k} I/Os = ${k * d} ms), then B runs ${aDone}-${aDone + lb}.\nI/O-aware (each burst of A, ${c} ms, is shorter than what B has left):\n${lines.join('\n')}\n-> B completes at ${bDone} instead of ${aDone + lb}; A still completes at ${aDone}.`,
    };
  };
  QZ.GEN_LABEL.l10_io = 'I/O-aware STCF overlap';

  /* ============================== generated: MLFQ accounting, old vs revised Rule 4 ============================== */
  QZ.gens.l10_mlfqGame = () => {
    for (;;) {
      const L = pick([10, 20]), n = R(3, 5), nFull = pick([0, 0, 1, 1, 2]);
      const bursts = shuffle(Array.from({ length: n }, (_, i) => (i < nFull ? L : R(2, 8) * L / 10)));
      let oldQ = 2, newQ = 2, used = 0, firstNew = 0; const lines = [];
      bursts.forEach((b, i) => {
        if (b === L && oldQ > 0) oldQ--;
        for (let m = 0; m < b; m++) {
          used++;
          if (used === L) { used = 0; if (newQ > 0) { newQ--; if (!firstNew) firstNew = i + 1; } }
        }
        lines.push(`burst ${i + 1} (${b} ms): Rules 4a/4b -> Q${oldQ}${b === L ? ' (full slice)' : ' (yielded early)'}; revised Rule 4 -> Q${newQ}, ${used} ms used of the current allotment`);
      });
      if (!firstNew) continue;
      return {
        kind: 'sim', q: `MLFQ with queues Q2 (highest), Q1, Q0. At every level the time slice and the time allotment are both ${L} ms. Job J starts in Q2 and uses the CPU in the bursts below; after each burst it briefly does I/O. A burst of exactly ${L} ms uses an entire slice; a shorter one means J gives up the CPU early. No boost. Under the revised rule, J is demoted the instant its allotment is used up (the rest of that burst counts at the new level); at Q0 it stays.`,
        state: { text: `CPU bursts of J (ms), in order: ${bursts.join(', ')}` },
        fields: [
          { label: 'Queue of J after the last burst under Rules 4a/4b (e.g. Q1)', ans: `Q${oldQ}|${oldQ}`, kind: 'text' },
          { label: 'Queue of J after the last burst under the revised Rule 4', ans: `Q${newQ}|${newQ}`, kind: 'text' },
          num('Number of the burst during which the revised rule first demotes J', firstNew),
        ],
        steps: `${lines.join('\n')}\nRules 4a/4b look at one slice at a time; the revised rule adds up all CPU time used at the level.`,
      };
    }
  };
  QZ.GEN_LABEL.l10_mlfqGame = 'MLFQ: old vs revised Rule 4';

  /* ============================== generated: MLFQ level trace with priority boost ============================== */
  QZ.gens.l10_boost = () => {
    for (;;) {
      const a2 = pick([5, 10]), a1 = pick([10, 20]), S = a2 + a1 + pick([10, 15, 20, 30]);
      const level = t => { const x = t % S; return x < a2 ? 2 : x < a2 + a1 ? 1 : 0; };
      const ts = [0, 1, 2].map(i => i * S + R(1, S - 2));
      if (new Set(ts.map(level)).size < 2) continue;
      const T = R(2, 3) * S + R(1, S - 1);
      let q0 = 0; for (let t = 0; t < T; t++) if (level(t) === 0) q0++;
      const lines = []; for (let s = 0; s < Math.max(T, ts[2] + 1); s += S) lines.push(`${s}-${s + a2}: Q2 | ${s + a2}-${s + a2 + a1}: Q1 | ${s + a2 + a1}-${s + S}: Q0 | boost at ${s + S}`);
      return {
        kind: 'sim', q: 'A CPU-bound job J (never does I/O) is the only job in a three-queue MLFQ (Q2 highest). It enters at t = 0. A boost moves it to Q2 and restarts its allotment.',
        state: { text: `Allotment: Q2 = ${a2} ms, Q1 = ${a1} ms, Q0 = no further demotion.\nPriority boost every S = ${S} ms (at t = ${S}, ${2 * S}, ...).` },
        fields: [
          ...ts.map(t => ({ label: `Queue of J during [${t}, ${t + 1}) ms (e.g. Q1)`, ans: `Q${level(t)}|${level(t)}`, kind: 'text' })),
          num(`Total time J spends in Q0 during [0, ${T}) ms`, q0, 'ms'),
        ],
        steps: `${lines.join('\n')}\nQ0 time in [0, ${T}) = ${q0} ms. Without the boost J would stay in Q0 after t = ${a2 + a1}.`,
      };
    }
  };
  QZ.GEN_LABEL.l10_boost = 'MLFQ levels with priority boost';

  /* ============================== generated: MLFQ short job arriving ============================== */
  QZ.gens.l10_mlfqShort = () => {
    const al = pick([5, 10, 20]);
    const aLevel = pick([1, 0]);
    const tb = aLevel === 1 ? al + R(1, al - 1) : 2 * al + R(1, 3 * al);
    const bTop = aLevel === 1 ? true : Math.random() < 0.4;
    const lb = bTop ? R(2, al - 1) : al + R(1, al - 1);
    const la = tb + R(2, 6) * al;
    const bq = bTop ? 2 : 1;
    const bFin = tb + lb, aFin = la + lb;
    return {
      kind: 'sim', q: 'MLFQ with queues Q2 (highest), Q1, Q0. Both jobs are CPU-only. A new job preempts a lower-priority job immediately. No boost happens during this trace, and switching costs nothing.',
      state: { text: `Allotment = ${al} ms at Q2 and at Q1; Q0 is the bottom.\nA: enters at t = 0, needs ${la} ms of CPU.\nB: enters at t = ${tb}, needs ${lb} ms of CPU.` },
      fields: [
        { label: 'Queue of A just before B arrives (e.g. Q1)', ans: `Q${aLevel}|${aLevel}`, kind: 'text' },
        { label: 'Queue in which B finishes', ans: `Q${bq}|${bq}`, kind: 'text' },
        num('Completion time of B', bFin, 'ms'),
        num('Completion time of A', aFin, 'ms'),
      ],
      steps: `A alone: 0-${al} in Q2, ${al}-${2 * al} in Q1, afterwards Q0. At t = ${tb} A is in Q${aLevel} and has run ${tb} ms.\nB enters Q2 (Rule 3) and preempts A. ${bTop ? `B needs ${lb} ms < ${al} ms, so it finishes in Q2 at ${bFin}.` : `B uses up its Q2 allotment at ${tb + al}, moves to Q1 (still above A in Q0) and finishes at ${bFin}.`}\nA resumes at ${bFin} with ${la - tb} ms left and finishes at ${aFin}.`,
    };
  };
  QZ.GEN_LABEL.l10_mlfqShort = 'MLFQ: short job joins a long job';

  QZ.add([
    G(10, 'fifo', 'l10_fifo', { id: 'gen:10:p1rf85', ref: 'L10 p.11-13', lvl: 2 }),
    G(10, 'sjf', 'l10_sjf', { id: 'gen:10:1vhgxzo', ref: 'L10 p.13-17', lvl: 2 }),
    G(10, 'stcf', 'l10_stcf', { id: 'gen:10:p21ov5', ref: 'L10 p.15-17', lvl: 3 }),
    G(10, 'rr', 'l10_rr', { id: 'gen:10:21mbx1', ref: 'L10 p.19-20', lvl: 2, lab: true }),
    G(10, 'rr vs sjf', 'l10_vs', { id: 'gen:10:21mc0q', ref: 'L10 p.20', lvl: 2 }),
    G(10, 'io', 'l10_io', { id: 'gen:10:21mbop', ref: 'L10 p.24', lvl: 2 }),
    G(10, 'mlfq accounting', 'l10_mlfqGame', { id: 'gen:10:129b263', ref: 'L10 p.28-33', lvl: 3 }),
    G(10, 'mlfq boost', 'l10_boost', { id: 'gen:10:1977im0', ref: 'L10 p.31-32', lvl: 2 }),
    G(10, 'mlfq trace', 'l10_mlfqShort', { id: 'gen:10:1j8uiy9', ref: 'L10 p.27-29', lvl: 3 }),
  ]);
})();
