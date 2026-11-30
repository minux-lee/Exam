/* Lecture 9 extension: ORDER / MATCH / SIM items (practice only) for threads. */
(function () {
  const { O, X, SIM, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];

  const SH = 'shared|per process|per-process|process';
  const PT = 'per-thread|per thread|private|thread|own';

  QZ.add([
    /* ============================== ORDER ============================== */
    O(9, 'motivation', 'Order the chain of reasoning that leads from old hardware to the thread abstraction.', [
      'The CPU limits performance while RAM and storage wait for it',
      'Processor speed improves much faster than memory and storage speed',
      'The bottleneck shifts to I/O, and the processor now waits for data',
      'Concurrency is called for: run other work while some work waits',
      'Using many processes for this proves expensive (creation, communication, context switch)',
      'A thread abstraction is introduced to add concurrency within a process cheaply',
    ], { mode: 'order', why: 'Hardware trends move the bottleneck, the I/O bottleneck calls for concurrency, and the cost of processes motivates threads.', ref: 'L9 p.3-8', lvl: 1 }),
    O(9, 'pthreads', 'The main thread creates a long-running worker and immediately waits for its result. Put the events in order.', [
      'main calls pthread_create() with the worker\'s start routine and argument',
      'main calls pthread_join() on the new thread ID while the worker is still running',
      'The worker finishes and calls pthread_exit(retval)',
      'pthread_join() returns in main, which now has the worker\'s return value',
    ], { mode: 'order', why: 'The ID is needed before joining, and join can only return after the target thread has terminated.', ref: 'L9 p.13', lvl: 1 }),
    O(9, 'cancellation', 'Thread T1 uses deferred cancellation to stop worker T2. There is no cancellation point inside the shared-data update of T2, and one comes after it. Put the events in order.', [
      'T1 creates T2 with pthread_create()',
      'T1 calls pthread_cancel() on T2 while T2 is in the middle of updating shared data',
      'T2 keeps running and finishes the update',
      'T2 reaches a cancellation point and finds that it should be cancelled',
      'T2 is terminated',
    ], { mode: 'order', why: 'Deferred cancellation does not kill T2 at the time of the request. With asynchronous cancellation it would die immediately.', ref: 'L9 p.15', lvl: 2 }),
    O(9, 'kernel threads', 'A Linux application creates a new thread (1:1 model). Recall the path until the new thread runs.', [
      'The application asks for a new thread',
      'A system call (clone()) enters the kernel',
      'The kernel creates a new task and keeps kernel state for it',
      'The OS scheduler picks the new task and runs it on a core',
    ], { mode: 'recall', distract: ['The library only adds an entry to a user-space thread table, never entering the kernel', 'The kernel loads a new program into a fresh address space for the thread', 'The new thread waits until the creating thread terminates'], why: 'In 1:1, thread creation needs a system call, the kernel knows every thread, and the OS schedules it.', ref: 'L9 p.20-27', lvl: 2 }),
    O(9, 'user threads', 'In an N:1 process, thread T1 makes a blocking read() directly to the kernel (not emulated), while T2 is ready. Recall what happens, in order.', [
      'T1 issues the blocking system call',
      'The kernel blocks the single kernel thread behind the process',
      'The device completes the requested I/O',
      'The kernel makes the process runnable again, so its user threads can execute',
    ], { mode: 'recall', distract: ['The kernel notices T2 in its thread table and schedules T2 instead of T1', 'The user-level library switches to T2 while the kernel thread stays blocked', 'The kernel creates a second kernel thread to run T2'], why: 'T2 cannot run in between although it is ready: the OS is unaware of user threads, and the library cannot run while its only kernel thread is blocked. The remedy is to emulate blocking calls with non-blocking ones.', ref: 'L9 p.24-25', lvl: 2 }),

    /* ============================== MATCH ============================== */
    X(9, 'models', 'Match each threading model with its description.', [
      ['One-to-one (1:1)', 'Each user thread has its own kernel thread; the most popular choice'],
      ['Many-to-one (N:1)', 'All user threads sit on a single kernel thread; no multi-core use'],
      ['Many-to-many (M:N)', 'Many user threads are multiplexed over a sufficient number of kernel threads'],
    ], { why: 'Windows and Linux use 1:1; Solaris Green Threads and GNU Portable Threads are N:1; Solaris before v9 was M:N.', ref: 'L9 p.22-26', lvl: 1 }),
    X(9, 'OS classification', 'Match each combination of address spaces and threads with an example from the lecture.', [
      ['One address space, one thread', 'MS-DOS, early Macintosh'],
      ['Many address spaces, one thread each', 'Traditional UNIX, xv6'],
      ['One address space, many threads', 'Many embedded OSes (VxWorks, uClinux)'],
      ['Many address spaces, many threads each', 'Mach, Linux, Windows, Solaris'],
    ], { why: 'The classification has two independent axes: number of address spaces and threads per address space.', ref: 'L9 p.28', lvl: 2 }),
    X(9, 'pthreads', 'Match each Pthreads call with what it does.', [
      ['pthread_create()', 'Starts a new thread that runs a given routine'],
      ['pthread_exit()', 'Terminates the calling thread, leaving a return value'],
      ['pthread_join()', 'Waits for a given thread to end and obtains its return value'],
      ['pthread_cancel()', 'Requests termination of a target thread before it completes'],
    ], { why: 'exit acts on the caller; join and cancel name a target thread.', ref: 'L9 p.13, p.15', lvl: 1 }),
    X(9, 'signal', 'Match each signal delivery choice with the situation or system it goes with.', [
      ['The thread to which the signal applies', 'Used for synchronous signals'],
      ['A dedicated thread', 'Solaris 2: one assigned thread receives all signals of the process'],
      ['Certain threads in the process', 'pthread implementation: typically one thread that is not blocking the signal'],
      ['Every thread in the process', 'The signal is broadcast to all threads'],
    ], { why: 'These are the delivery options for a multithreaded process.', ref: 'L9 p.16', lvl: 2 }),
    X(9, 'user threads', 'In an N:1 system, match each event with its consequence.', [
      ['The OS picks a process whose user threads are all idle', 'CPU time goes to a process with nothing useful to do'],
      ['The OS unschedules a process while a thread holds a lock', 'The lock stays held while its owner cannot run'],
      ['A thread is about to perform I/O', 'The library should use a non-blocking call to avoid stalling the process'],
      ['A thread takes a page fault', 'All threads block; this is not a call the library can replace beforehand'],
      ['The machine gains more cores', 'The process still executes on only one core at a time'],
    ], { why: 'All of these come from the OS seeing a single schedulable unit per process.', ref: 'L9 p.25', lvl: 2 }),
    X(9, 'linux', 'Match each Linux / POSIX term with its meaning.', [
      ['task', 'The basic unit in Linux'],
      ['clone()', 'System call Linux uses to create a task for each application thread'],
      ['CLONE_VM, CLONE_FILES, ...', 'Choose which resources the new task shares'],
      ['POSIX thread model', 'A single process containing one or more threads'],
    ], { why: 'Linux threads are separate tasks that selectively share resources.', ref: 'L9 p.27', lvl: 1 }),

    /* ============================== static SIM ============================== */
    SIM(9, 'address space', 'One process runs three threads. For each item, write "shared" (one for the whole process) or "per-thread" (each thread has its own).', { text: 'Items belong to a single multithreaded pthread process.' }, [
      { label: 'Code of the functions', ans: SH, kind: 'text' },
      { label: 'A global counter in the data region', ans: SH, kind: 'text' },
      { label: 'The heap', ans: SH, kind: 'text' },
      { label: 'The stack', ans: PT, kind: 'text' },
      { label: 'Program counter and stack pointer', ans: PT, kind: 'text' },
      { label: 'Signal handlers', ans: SH, kind: 'text' },
      { label: 'Signal mask', ans: PT, kind: 'text' },
    ], { steps: 'Shared: code, data, heap, signal handlers (and other process resources such as IO state).\nPer thread: stack, CPU state (PC, SP, registers), signal mask.\nNote: a per-thread stack is still in the shared address space, so it is not protected.', ref: 'L9 p.9, p.16', lvl: 1 }),
    SIM(9, 'overhead', 'Complete the process vs. thread comparison. Answer high / low for the overheads and yes / no for protection.', { table: { head: ['Item', 'Processes', 'Threads'], rows: [
      ['Switch overhead (overall)', '(1)', '(2)'],
      ['CPU-state part of a process switch', '(3)', '-'],
      ['Memory/IO-state part of a process switch', '(4)', '-'],
      ['Creation cost', '(5)', '(6)'],
      ['Memory protection between them', '(7)', '(8)'],
      ['Sharing overhead', '(9)', '(10)'],
    ] } }, [
      { label: '(1)', ans: 'high|h', kind: 'text' },
      { label: '(2)', ans: 'low|l', kind: 'text' },
      { label: '(3)', ans: 'low|l', kind: 'text' },
      { label: '(4)', ans: 'high|h', kind: 'text' },
      { label: '(5)', ans: 'high|h', kind: 'text' },
      { label: '(6)', ans: 'low|l', kind: 'text' },
      { label: '(7)', ans: 'yes|y', kind: 'text' },
      { label: '(8)', ans: 'no|n', kind: 'text' },
      { label: '(9)', ans: 'high|h', kind: 'text' },
      { label: '(10)', ans: 'low|l', kind: 'text' },
    ], { steps: 'Process switch: high, because of memory/IO state (CPU state itself is low). Thread switch: low (CPU state only).\nCreation: high vs low. Protection: yes vs no. Sharing: high (at least a context switch) vs low.', ref: 'L9 p.10-11', lvl: 1 }),
    SIM(9, 'models', 'Compare kernel-level (1:1) threads with user-level (N:1) threads.', { table: { head: ['Question', 'Kernel-level 1:1', 'User-level N:1'], rows: [
      ['Who manages the threads? (kernel / library)', '(1)', '(2)'],
      ['A thread operation is a ... (system call / procedure call)', '(3)', '(4)'],
      ['Where is the thread table? (kernel / user)', '(5)', '(6)'],
      ['Can threads of one process use several cores? (yes / no)', '(7)', '(8)'],
    ] } }, [
      { label: '(1)', ans: 'kernel|OS|operating system', kind: 'text' },
      { label: '(2)', ans: 'library|thread library|user library', kind: 'text' },
      { label: '(3)', ans: 'system call|syscall|system calls|syscalls', kind: 'text' },
      { label: '(4)', ans: 'procedure call|procedure|function call|procedure calls|function calls', kind: 'text' },
      { label: '(5)', ans: 'kernel|kernel space', kind: 'text' },
      { label: '(6)', ans: 'user|user space', kind: 'text' },
      { label: '(7)', ans: 'yes|y', kind: 'text' },
      { label: '(8)', ans: 'no|n', kind: 'text' },
    ], { steps: 'Kernel-level: managed by the kernel, operations are system calls, kernel keeps the thread table, OS schedules every thread.\nUser-level N:1: library in the process, procedure calls, thread table in user space, only one kernel thread so no multi-core.', ref: 'L9 p.20-25', lvl: 1 }),
  ]);

  /* ============================== generators ============================== */
  QZ.gens.l09_forkExec = () => {
    const std = pick(['pthreads', 'ui']);
    const names = ['A', 'B', 'C', 'D', 'E'];
    const start = R(3, 5);
    let procs, events, lines, forks, others;
    do {
      procs = [{ n: 'A', t: start }]; events = []; lines = [`start: A=${start}`]; forks = 0; others = 0;
      for (let i = 0; i < 4; i++) {
        const p = pick(procs);
        const kinds = ['create', 'create'];
        if (p.t >= 2) kinds.push('exit', 'exec');
        if (forks < 2) { kinds.push('fork', 'fork', 'fork'); if (std === 'ui') kinds.push('fork1', 'fork1'); }
        const k = pick(kinds);
        let e, why;
        if (k === 'create') { p.t++; others++; e = `A thread in ${p.n} calls pthread_create()`; why = `${p.n} gains one thread`; }
        else if (k === 'exit') { p.t--; others++; e = `One thread in ${p.n} calls pthread_exit()`; why = `${p.n} loses one thread`; }
        else if (k === 'exec') { p.t = 1; others++; e = `A thread in ${p.n} calls exec()`; why = 'exec() replaces the entire process; one thread runs the new program'; }
        else {
          const c = { n: names[procs.length], t: (k === 'fork' && std === 'ui') ? p.t : 1 };
          procs.push(c); forks++;
          e = `A thread in ${p.n} calls ${k}(), creating process ${c.n}`;
          why = c.t === 1 && !(k === 'fork' && std === 'ui') ? `only the calling thread is duplicated into ${c.n}` : `all ${p.t} threads of ${p.n} are duplicated into ${c.n}`;
        }
        events.push(`${i + 1}. ${e}`);
        lines.push(`after ${i + 1}: ${why} -> ${procs.map(x => x.n + '=' + x.t).join(', ')}`);
      }
    } while (forks < 1 || others < 1);
    const total = procs.reduce((s, x) => s + x.t, 0);
    const last = procs[procs.length - 1];
    const rule = std === 'pthreads'
      ? 'The system follows the Pthreads implementation of fork().'
      : 'The system follows the Unix International standard: it provides both fork() and fork1().';
    return {
      kind: 'sim',
      q: 'Trace the threads of each process. Assume every call succeeds, no process or thread ends except as listed, and after exec() the process has a single thread running the new program.',
      state: { text: `${rule}\nInitially there is one process, A, with ${start} threads.\n\n${events.join('\n')}` },
      fields: [
        { label: 'Number of address spaces (processes) at the end', ans: procs.length, kind: 'num' },
        { label: `Number of threads in process ${last.n} at the end`, ans: last.t, kind: 'num' },
        { label: 'Number of thread stacks over all processes at the end', ans: total, kind: 'num' },
      ],
      steps: lines.join('\n') + `\n-> ${procs.length} processes; ${last.n} has ${last.t}; one stack per thread, so ${total} stacks.`,
    };
  };

  QZ.gens.l09_models = () => {
    const k = pick([2, 3, 4, 6, 8, 12]);
    const n1 = R(3, 7), b1 = R(1, n1 - 1);
    const n2 = R(3, 8), b2 = R(0, 1);
    const m = R(2, 4), n3 = R(m + 3, 12);
    const r1 = Math.min(k, n1 - b1), r2 = b2 ? 0 : 1, r3 = Math.min(k, m);
    const all = Math.min(k, n1 - b1 + r2 + m);
    return {
      kind: 'sim',
      q: 'Three processes use different thread implementations. A thread that is not waiting for a page fault is CPU-bound and ready to run. Each kernel thread of R can run any user thread of R.',
      state: { text: `The machine has ${k} cores.`, table: { head: ['Process', 'Model', 'User threads', 'Kernel threads', 'Threads waiting on a page fault'], rows: [
        ['P', '1:1', n1, '-', b1],
        ['Q', 'N:1', n2, '-', b2],
        ['R', 'M:N', n3, m, 0],
      ] } },
      fields: [
        { label: 'Total kernel threads backing P, Q and R', ans: n1 + 1 + m, kind: 'num' },
        { label: 'P alone on the machine: max threads executing at once', ans: r1, kind: 'num' },
        { label: 'Q alone on the machine: max threads executing at once', ans: r2, kind: 'num' },
        { label: 'R alone on the machine: max threads executing at once', ans: r3, kind: 'num' },
        { label: 'All three together: max number of busy cores', ans: all, kind: 'num' },
      ],
      steps: `Kernel threads: P (1:1) = ${n1}, Q (N:1) = 1, R (M:N) = ${m} -> ${n1 + 1 + m}.\nP: ${n1} - ${b1} blocked = ${n1 - b1} runnable, min with ${k} cores = ${r1}.\nQ: ${b2 ? 'a page fault in one thread blocks the whole process -> 0' : 'no fault, but only one kernel thread -> 1'}.\nR: limited by its ${m} kernel threads -> ${r3}.\nTogether: min(${k}, ${n1 - b1} + ${r2} + ${m}) = ${all}.`,
    };
  };

  QZ.gens.l09_sharedVars = () => {
    const g0 = R(1, 5), h0 = R(1, 5), x0 = R(10, 30), m0 = R(2, 6), a = R(1, 4), b = R(5, 8);
    let order;
    do { order = [pick(['f', 'k']), pick(['f', 'k']), pick(['f', 'k'])]; } while (new Set(order).size < 2);
    let g = g0, h = h0, m = m0;
    const lines = [`start: g=${g}, *h=${h}, main m=${m}`];
    order.forEach((fn, i) => {
      if (fn === 'f') {
        const x = a + g; g = x; m += x;
        lines.push(`run ${i + 1} (f): its own x = ${x}; g = ${g}; m += x -> m = ${m}; *h = ${h}`);
      } else {
        const x = b + h; h = x; g += m;
        lines.push(`run ${i + 1} (k): its own x = ${x}; *h = ${h}; g += m (${m}) -> g = ${g}; m = ${m}`);
      }
    });
    const code = [
      `int g = ${g0};`,
      'int *h;',
      '',
      'void *f(void *arg) {',
      `    int x = ${a};`,
      '    x = x + g;',
      '    g = x;',
      '    *(int *)arg += x;',
      '    return NULL;',
      '}',
      '',
      'void *k(void *arg) {',
      `    int x = ${b};`,
      '    x = x + *h;',
      '    *h = x;',
      '    g += *(int *)arg;',
      '    return NULL;',
      '}',
      '',
      'int main(void) {',
      '    pthread_t t;',
      `    int x = ${x0}, m = ${m0};`,
      '    h = malloc(sizeof(int));',
      `    *h = ${h0};`,
      ...order.map(fn => `    pthread_create(&t, NULL, ${fn}, &m); pthread_join(t, NULL);`),
      '    /* report values here */',
      '}',
    ].join('\n');
    return {
      kind: 'sim',
      q: 'All calls succeed, and each thread is joined before the next one is created. What are the values when main reaches the comment?',
      state: { code },
      fields: [
        { label: 'g', ans: g, kind: 'num' },
        { label: '*h', ans: h, kind: 'num' },
        { label: 'main\'s m', ans: m, kind: 'num' },
      ],
      steps: lines.join('\n') + `\n-> g=${g}, *h=${h}, m=${m}. Globals and the heap are shared. Each x is a separate stack variable, but m on main's stack is reachable through the pointer.`,
    };
  };

  Object.assign(QZ.GEN_LABEL, {
    l09_forkExec: 'Threads across create / fork / exec',
    l09_models: 'Parallelism under 1:1, N:1, M:N',
    l09_sharedVars: 'Shared vs per-thread variables trace',
  });

  QZ.add([
    G(9, 'fork', 'l09_forkExec', { ref: 'L9 p.14', lvl: 3 }),
    G(9, 'models', 'l09_models', { ref: 'L9 p.22-26', lvl: 3 }),
    G(9, 'address space', 'l09_sharedVars', { ref: 'L9 p.9', lvl: 3 }),
  ]);
})();
