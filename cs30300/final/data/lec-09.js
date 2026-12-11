/* Lecture 9: threads - abstraction, APIs, implementation */
(function () {
  const { C, TF, M, N } = QZ.mk;
  QZ.add([
    /* ---------- cloze ---------- */
    C(9, 'bottleneck', 'A single component or resource that limits how fast the whole system can go is called the system\'s {{bottleneck|performance bottleneck}}.', { id: 'cloze:9:1bu3pw3', ref: 'L9 p.2', lvl: 1 }),
    C(9, 'bottleneck', 'In early computers the {{CPU|processor}} limited performance while RAM and storage were under-utilized; as hardware evolved, the limit moved to {{IO|I/O|input/output|IO devices|I/O devices}}.', { id: 'cloze:9:ef9a1d', ref: 'L9 p.3-5', lvl: 1 }),
    C(9, 'bottleneck', 'Moore\'s law states that the number of {{transistors|transistor}} in an integrated circuit doubles about every {{two|2}} years.', { id: 'cloze:9:1na1wag', ref: 'L9 p.4', lvl: 1 }),
    C(9, 'concurrency', 'An OS or a process that must deal with multiple things happening at the same time needs {{concurrency}}.', { id: 'cloze:9:dfcad5', ref: 'L9 p.6', lvl: 1 }),
    C(9, 'concurrency', 'Splitting one problem into pieces so that several processors work on them at the same time is called {{parallel|parallelism}} computing.', { id: 'cloze:9:1g5gbm6', ref: 'L9 p.6', lvl: 1 }),
    C(9, 'thread', 'Since the OS can run or suspend each thread on its own at any time, a thread represents a separately {{schedulable|scheduled}} task.', { id: 'cloze:9:gdxk2n', ref: 'L9 p.8', lvl: 1 }),
    C(9, 'thread', 'When the two roles are separated, the process serves as the unit of {{protection|isolation}} and the thread serves as the unit of {{execution|scheduling}}.', { id: 'cloze:9:oysrz1', ref: 'L9 p.8', lvl: 1 }),
    C(9, 'thread', 'Whether one protection domain holds a single thread or many is an independent choice; in other words, protection is {{orthogonal|an orthogonal concept}} to threads.', { id: 'cloze:9:ua17tn', ref: 'L9 p.8', lvl: 2 }),
    C(9, 'address space', 'Threads of one process use the same code, data and {{heap}}, but each thread is given its own {{stack|user stack}}.', { id: 'cloze:9:1o82m7u', ref: 'L9 p.9', lvl: 1 }),
    C(9, 'overhead', 'A switch between two threads of one process only deals with {{CPU|processor|register|CPU register}} state, while a process switch also pays a high cost for the memory and {{IO|I/O}} state.', { id: 'cloze:9:18vpoy6', ref: 'L9 p.10-11', lvl: 1 }),
    C(9, 'pthreads', 'The POSIX standard API for creating and synchronizing threads, which defines behavior but leaves the implementation to the library developer, is called {{Pthreads|pthread|POSIX threads|POSIX thread}}.', { id: 'cloze:9:1nxsw0k', ref: 'L9 p.12', lvl: 1 }),
    C(9, 'pthreads', 'To wait until a particular thread has ended and to receive its return value, a Pthreads program calls {{pthread_join|pthread_join()|join}}.', { id: 'cloze:9:1pfdne7', ref: 'L9 p.13', lvl: 1 }),
    C(9, 'fork', 'Under the Unix International standard, the call that creates a child containing only the calling thread is {{fork1|fork1()}}.', { id: 'cloze:9:1xdc7xf', ref: 'L9 p.14', lvl: 2 }),
    C(9, 'cancellation', 'Once one search thread finds the record, the program terminates the other search threads before they finish. This operation is called thread {{cancellation|cancel|canceling|cancelling}}.', { id: 'cloze:9:14nx56y', ref: 'L9 p.15', lvl: 1 }),
    C(9, 'cancellation', 'Killing the target thread immediately is {{asynchronous|async}} cancellation; letting it end only when it reaches a cancellation point is {{deferred}} cancellation.', { id: 'cloze:9:c5a7ck', ref: 'L9 p.15', lvl: 1 }),
    C(9, 'cancellation', 'Broadly speaking, a cancellation point is a place in a thread\'s control flow where control goes back to the {{scheduler|thread scheduler|CPU scheduler}}.', { id: 'cloze:9:ypkb9b', ref: 'L9 p.15', lvl: 2 }),
    C(9, 'signal', 'In pthreads, signal handlers are defined per {{process}}, whereas signal masks are kept per {{thread}}.', { id: 'cloze:9:1z0c434', ref: 'L9 p.16', lvl: 1 }),
    C(9, 'kernel threads', 'The most popular threading model, used by Linux, gives every user-level thread its own kernel thread; it is the {{one-to-one|1:1|one to one}} model.', { id: 'cloze:9:17l7drd', ref: 'L9 p.22', lvl: 1 }),
    C(9, 'user threads', 'User-level threads are managed by a {{library|thread library|user-level library|runtime library|runtime system|run-time system}} linked into the program, and each thread operation is an ordinary {{procedure|function|library}} call.', { id: 'cloze:9:1juju1c', ref: 'L9 p.23', lvl: 1 }),
    C(9, 'user threads', 'So that one thread\'s I/O does not stop an N:1 process, the library has to emulate blocking system calls by issuing {{non-blocking|nonblocking}} calls to the kernel.', { id: 'cloze:9:ozbch3', ref: 'L9 p.25', lvl: 2 }),
    C(9, 'models', 'A model that maps many user-level threads onto several kernel threads, letting the OS create a sufficient number of them, is the {{many-to-many|M:N|many to many|M to N}} model.', { id: 'cloze:9:1kj5odh', ref: 'L9 p.26', lvl: 1 }),
    C(9, 'linux', 'Linux calls its basic unit a {{task}}, and creates one for each application thread with the {{clone|clone()}} system call.', { id: 'cloze:9:19s6z01', ref: 'L9 p.27', lvl: 1 }),

    /* ---------- true / false ---------- */
    TF(9, 'bottleneck', 'Once a system designer has found the bottleneck, it stays at the same component even as hardware technology evolves.', false, 'Bottlenecks often shift with hardware evolution (for example from CPU to IO).', { id: 'tf:9:168lc33', ref: 'L9 p.2', lvl: 1 }),
    TF(9, 'bottleneck', 'Recent work argues that devices have become so fast that I/O may no longer be the bottleneck.', true, 'The bottleneck keeps shifting; textbook assumptions can become outdated.', { id: 'tf:9:g7e6ef', ref: 'L9 p.18', lvl: 2 }),
    TF(9, 'bottleneck', 'Long-term processor trend data show single-thread performance growing more slowly while the number of logical cores rises.', true, 'Frequency and power also levelled off from the mid-2000s, which makes using many cores important.', { id: 'tf:9:2lca14', ref: 'L9 p.18', lvl: 1 }),
    TF(9, 'motivation', 'A process with a single execution flow can speed itself up by using several cores at the same time.', false, 'A single process (one execution flow) cannot benefit from multi-cores; this motivates threads.', { id: 'tf:9:15jr5nr', ref: 'L9 p.7', lvl: 1 }),
    TF(9, 'thread', 'Because each thread is a single execution sequence, a programmer can think about the code of one thread with the familiar programming model.', true, '', { id: 'tf:9:6t2yj9', ref: 'L9 p.8', lvl: 1 }),
    TF(9, 'thread', 'A thread being separately schedulable means the OS may suspend it only at points that the thread itself chooses.', false, 'The OS can run or suspend a thread at any time.', { id: 'tf:9:5axp9', ref: 'L9 p.8', lvl: 2 }),
    TF(9, 'address space', 'Because every thread has its own stack, one thread is prevented from modifying a local variable of another thread in the same process.', false, 'A private stack is not protection: it is in the same address space, so a pointer to it can be used to read or write it.', { id: 'tf:9:yre8sa', ref: 'L9 p.9', lvl: 2 }),
    TF(9, 'overhead', 'Sharing data between two processes involves at least a context switch, so it costs more than sharing between threads of one process.', true, '', { id: 'tf:9:1lc1e58', ref: 'L9 p.10-11', lvl: 1 }),
    TF(9, 'pthreads', 'pthread_create() writes the ID of the new thread through its first argument.', true, 'The first parameter is pthread_t *tid; the new thread runs start_routine(arg).', { id: 'tf:9:1tgkdpb', ref: 'L9 p.13', lvl: 1 }),
    TF(9, 'fork', 'In the Unix International standard, plain fork() gives the child only the thread that called it.', false, 'There fork() duplicates all parent threads; fork1() duplicates only the calling thread.', { id: 'tf:9:1fjvkoc', ref: 'L9 p.14', lvl: 2 }),
    TF(9, 'fork', 'When one thread of a multithreaded process calls exec(), normally only that thread is replaced and the others keep running the old program.', false, 'exec() normally replaces the entire process.', { id: 'tf:9:p49jjh', ref: 'L9 p.14', lvl: 1 }),
    TF(9, 'cancellation', 'The Pthreads API offers deferred cancellation but not asynchronous cancellation.', false, 'It supports both.', { id: 'tf:9:o40p75', ref: 'L9 p.15', lvl: 1 }),
    TF(9, 'signal', 'A synchronous signal is delivered to the thread to which the signal applies.', true, '', { id: 'tf:9:u2ln1o', ref: 'L9 p.16', lvl: 1 }),
    TF(9, 'kernel threads', 'Creating a kernel-level thread is cheaper than creating a process, yet kernel-level threads can still be too expensive.', true, 'Cheaper than processes, but every operation is a system call and needs kernel state.', { id: 'tf:9:16x99ok', ref: 'L9 p.20-21', lvl: 1 }),
    TF(9, 'user threads', 'In an N:1 user-level implementation, the kernel keeps a thread table and schedules each user thread separately.', false, 'The threads are invisible to the OS; the thread table lives in user space inside each process, and the kernel only has the process table.', { id: 'tf:9:1mlzm8o', ref: 'L9 p.23-24', lvl: 1 }),
    TF(9, 'user threads', 'An N:1 thread library can avoid blocking the process on a page fault by replacing the faulting access with a non-blocking system call in advance.', false, 'The non-blocking trick applies to system calls. A page fault is raised by hardware, so all threads in the process are blocked.', { id: 'tf:9:1e4v1o2', ref: 'L9 p.25', lvl: 3 }),
    TF(9, 'linux', 'In a Linux program that only calls fork() and/or exec(), a task is identical to a process.', true, '', { id: 'tf:9:fflvfh', ref: 'L9 p.27', lvl: 1 }),
    TF(9, 'linux', 'Linux\'s approach of separate tasks sharing resources once caused POSIX compatibility problems, for example with signal handling, exit() and exec().', true, 'POSIX views a process containing threads, so such operations must treat the group as one process.', { id: 'tf:9:ngcwi3', ref: 'L9 p.27', lvl: 2 }),

    /* ---------- multiple choice ---------- */
    M(9, 'bottleneck', 'A server\'s CPU is idle most of the time because requests keep waiting for disk reads. Which statements are correct?', [
      'In this scenario, the disk is the bottleneck',
      'Buying a faster CPU alone would remove the limit',
      'Running other tasks that need only the CPU during the waits can raise CPU utilization',
      'Identifying the limiting resource is an important job of the system designer',
    ], 'acd', 'b is wrong: speeding up a component that is already waiting does not help; the slow storage limits the system.', { id: 'mcq:9:i6uvs0', ref: 'L9 p.2-6', lvl: 1 }),
    M(9, 'motivation', 'Which are drawbacks of building concurrency out of many cooperating processes?', [
      'The OS gives no memory protection between the processes',
      'Creating each process is expensive',
      'Communication between processes has high overhead',
      'Context switching between processes is expensive',
    ], 'bcd', 'a is false: processes are protected and isolated from each other. The costs are creation, communication, context switching and cumbersome programming.', { id: 'mcq:9:1f05k8z', ref: 'L9 p.7', lvl: 1 }),
    M(9, 'thread', 'Which statements about threads and protection are correct?', [
      'One protection domain may contain several threads',
      'Each protection domain must contain exactly one thread',
      'Leaving out protection between threads of a process favors performance',
      'Each thread forms its own protection domain separate from its siblings',
    ], 'ac', 'Protection is orthogonal to threads: one or many threads per domain, and no protection between threads for performance.', { id: 'mcq:9:6a6v9l', ref: 'L9 p.8', lvl: 2 }),
    M(9, 'address space', 'Threads T1 and T2 belong to the same process. Which of the following do they share?', [
      'The heap',
      'The stack pointer register value',
      'Global variables in the data region',
      'The program counter',
    ], 'ac', 'Code, data and heap are shared; PC, SP (CPU state) and the stack are per thread.', { id: 'mcq:9:1higik5', ref: 'L9 p.9', lvl: 1 }),
    M(9, 'address space', 'Several threads run work() below; malloc succeeds and local variables are stored on the stack. Which items are placed on the calling thread\'s own stack?', [
      'The variable g',
      'The variable x',
      'The pointer variable p itself',
      'The block returned by malloc',
    ], 'bc', 'x and the pointer variable p are locals, so each thread has its own on its stack. g is in the shared data region and the malloc\'d block is in the shared heap.', { id: 'mcq:9:pf3fu9', ref: 'L9 p.9', lvl: 2, code: 'int g;\n\nvoid *work(void *arg) {\n    int x = 1;\n    int *p = malloc(sizeof(int));\n    *p = x + g;\n    return p;\n}' }),
    M(9, 'overhead', 'Why is switching between two threads of one process cheaper than switching between two processes?', [
      'The memory state (address space / page table) does not have to be changed',
      'No CPU registers need to be saved or restored',
      'Threads have no stacks, so there is nothing to track',
      'Threads are never switched by a scheduler',
    ], 'a', 'A thread switch only handles CPU state. Registers still must be saved, each thread has a stack, and threads are scheduled.', { id: 'mcq:9:1lewvgb', ref: 'L9 p.9-11', lvl: 2 }),
    M(9, 'pthreads', 'A thread wants to end itself and leave a result value that another thread can collect later. Which call should it make?', [
      'pthread_create()',
      'pthread_join()',
      'pthread_exit()',
      'pthread_cancel()',
    ], 'c', 'pthread_exit(retval) ends the calling thread. pthread_join is called by the thread that waits for the result; pthread_cancel terminates a target thread.', { id: 'mcq:9:jzybsp', ref: 'L9 p.13', lvl: 1 }),
    M(9, 'fork', 'A process using the Pthreads implementation has threads T1-T4, and T3 calls fork(). Which statements are correct right after the call?', [
      'The child contains only a copy of T3',
      'The child contains copies of all four threads',
      'T3 no longer exists in the parent',
      'The parent still has four threads',
    ], 'ad', 'Pthreads fork() duplicates only the calling thread into the child; the parent is not reduced.', { id: 'mcq:9:135zvqd', ref: 'L9 p.14', lvl: 2 }),
    M(9, 'cancellation', 'T2 holds a lock and is halfway through updating a shared list when T1 cancels it using asynchronous cancellation. Which can happen?', [
      'T2 is terminated immediately',
      'The list is left partially updated',
      'The lock is never released by T2',
      'T2 is guaranteed to finish the update before it ends',
    ], 'abc', 'Asynchronous cancellation kills the target at once, even while it holds resources or updates shared data. Deferred cancellation limits termination to cancellation points.', { id: 'mcq:9:1i52a45', ref: 'L9 p.15', lvl: 2 }),
    M(9, 'signal', 'A pthread program has threads T1, T2 and T3. A signal aimed at the process arrives while T1 and T2 block it and T3 does not. Which statements are correct?', [
      'It is delivered to all three threads regardless of their masks',
      'Typically it is delivered only to T3',
      'It must go to T1 because T1 was created first',
      'The handler for this signal is shared by the whole process',
    ], 'bd', 'The pthread implementation typically delivers to a single thread that is not blocking the signal. Handlers are per process; masks are per thread.', { id: 'mcq:9:rd8gzn', ref: 'L9 p.16', lvl: 3 }),
    M(9, 'kernel threads', 'Which are limitations of kernel-level threads?', [
      'Every thread operation is a system call',
      'Per-thread kernel state can limit the number of simultaneous threads',
      'One general design has to serve all programmers, languages and runtimes',
      'Threads of one process cannot run on different cores',
    ], 'abc', 'd describes the N:1 user-level model. The OS also has to scale well as the number of threads grows.', { id: 'mcq:9:8q5j8i', ref: 'L9 p.21', lvl: 1 }),
    M(9, 'user threads', 'Which are advantages of user-level threads compared with kernel-level threads?', [
      'The thread library can be tuned to the needs of the application',
      'The library is portable',
      'In the N:1 model, threads of a process run in parallel on many cores',
      'Thread operations complete without involving the kernel',
    ], 'abd', 'N:1 cannot leverage multi-core CPUs. User-level operations are procedure calls, roughly 10-100x faster.', { id: 'mcq:9:1xechd5', ref: 'L9 p.23-25', lvl: 1 }),
    M(9, 'user threads', 'Which problems of user-level threads follow from the OS being unaware of them?', [
      'Every switch between threads of one process must make a system call',
      'The OS may schedule a process whose threads are all idle',
      'The OS may unschedule a process while one of its threads holds a lock',
      'A thread that starts blocking I/O may stall the entire process',
    ], 'bcd', 'a is false: user-level switches are done by the library without the kernel.', { id: 'mcq:9:1mub2ys', ref: 'L9 p.25', lvl: 2 }),
    M(9, 'models', 'A program has 8 CPU-bound user threads on an idle 8-core machine. Under which implementations can more than one of its threads execute at the same instant?', [
      'N:1',
      '1:1',
      'M:N with 4 kernel threads',
      'M:N with 1 kernel thread',
    ], 'bc', 'Parallelism needs more than one kernel thread. N:1 and M:N with a single kernel thread give the OS only one schedulable unit.', { id: 'mcq:9:fsf3hb', ref: 'L9 p.22-26', lvl: 2 }),
    M(9, 'linux', 'In the POSIX view of threads, which items are specific to each thread?', [
      'CPU registers',
      'Open files',
      'Signal handlers',
      'Blocked signal mask',
    ], 'ad', 'CPU registers, user stack and blocked signal mask are per thread; all other resources are global to the process.', { id: 'mcq:9:11y82j9', ref: 'L9 p.27', lvl: 2 }),

    /* ---------- calculation ---------- */
    N(9, 'models', 'A process runs 20 CPU-bound user threads over 6 kernel threads (M:N) on an idle 8-core machine. At most how many of its threads can execute simultaneously?', 6, 'Parallelism is limited by min(user threads, kernel threads, cores) = min(20, 6, 8) = 6.', { id: 'calc:9:1cj95aa', ref: 'L9 p.26', lvl: 2 }),
    N(9, 'models', 'Process A uses 1:1 with 6 user threads, process B uses N:1 with 10 user threads, and process C uses M:N with 12 user threads on 3 kernel threads. How many kernel threads back these three processes in total?', 10, 'A: 6, B: 1, C: 3. Total 6 + 1 + 3 = 10.', { id: 'calc:9:5m5tjp', ref: 'L9 p.22-26', lvl: 2 }),
    N(9, 'overhead', 'Assume saving/restoring CPU state costs 1 us and switching the memory/IO state costs 9 us. How much switching time is saved, in us, if 200 switches happen between threads of one process instead of between different processes?', 1800, 'Process switch = 1 + 9 = 10 us; thread switch = 1 us (CPU state only). Saving = 200 x 9 = 1800 us.', { id: 'calc:9:42e9sr', ref: 'L9 p.10-11', lvl: 2, unit: 'us' }),
  ]);
})();

/* review follow-up: MEDIUM coverage gaps */
(function () {
  const { C, TF, M } = QZ.mk;
  QZ.add([
    M(9, 'bottleneck', 'Over many years CPU performance grew about 60% per year while memory performance grew about 7% per year. Which statements follow?', ['The gap between CPU and memory performance widened year after year', 'The processor increasingly waits for data from memory', 'Memory remained faster than the CPU, so the CPU stayed the bottleneck', 'The two growth rates imply that the bottleneck can never move again'], 'ab', 'Faster CPU growth widens the gap, so the CPU ends up waiting. Bottlenecks keep shifting as hardware evolves.', { id: 'mcq:9:1uycc2y', ref: 'L9 p.4', lvl: 2 }),
    C(9, 'user threads', 'Because thread operations are plain procedure calls with no kernel involvement, user-level threads are roughly {{10-100|10~100|10 to 100|10x-100x|10-100x|10–100}} times faster than kernel-level threads.', { id: 'cloze:9:y7ihaf', ref: 'L9 p.23', lvl: 1 }),
    TF(9, 'kernel threads', 'Because the kernel keeps state for every kernel-level thread, it can limit how many threads exist at once, and the OS must scale well as the thread count grows.', true, 'These are listed limitations of kernel-level threads.', { id: 'tf:9:vaiu6s', ref: 'L9 p.21', lvl: 1 }),
  ]);
})();
