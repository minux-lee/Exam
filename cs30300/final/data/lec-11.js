/* Lecture 11: locks (race condition, critical section, lock implementations) */
(function () {
  const { C, TF, M, N } = QZ.mk;
  QZ.add([
    /* ---------- cloze ---------- */
    C(11, 'race', 'Two threads touch the same shared data concurrently, so the result depends on timing and may differ from run to run. This situation is called a {{race|data race}} condition.', { id: 'cloze:11:1b8lvlz', ref: 'L11 p.6', lvl: 1 }),
    C(11, 'race', 'Bugs that are hard to debug because they depend on timing and do not reproduce reliably are nicknamed {{Heisenbugs|Heisenbug|Heisen bugs|Heisen bug}}.', { id: 'cloze:11:1ic59wl', ref: 'L11 p.6', lvl: 1 }),
    C(11, 'race', 'On RISC-V, the statement g++ on a global variable is compiled into {{3|three}} memory/arithmetic instructions (not counting ret), so a thread can be preempted in the middle of the increment.', { id: 'cloze:11:12np76d', ref: 'L11 p.4', lvl: 1 }),
    C(11, 'sharing', 'A global variable is stored in the {{static data|data|static|static data segment|data segment}} segment, while a dynamically allocated object is stored in the {{heap}}; threads can share both.', { id: 'cloze:11:mk6p0x', ref: 'L11 p.5', lvl: 1 }),
    C(11, 'race', 'Synchronization controls access to shared resources, and the price of doing so is that it restricts {{concurrency|the concurrency|parallelism}}.', { id: 'cloze:11:181xhst', ref: 'L11 p.6', lvl: 2 }),
    C(11, 'critical section', 'A piece of code that accesses a shared resource, usually a variable or data structure, is called a {{critical section}}.', { id: 'cloze:11:1c2moxd', ref: 'L11 p.8', lvl: 1 }),
    C(11, 'critical section', 'The property that only one thread at a time can execute inside a critical section, while all others wait on entry, is called {{mutual exclusion}}.', { id: 'cloze:11:11wonbn', ref: 'L11 p.8', lvl: 1 }),
    C(11, 'lock', 'A thread calls {{acquire|acquire()|lock|lock()}} before entering a critical section and {{release|release()|unlock|unlock()}} after leaving it.', { id: 'cloze:11:15k533z', ref: 'L11 p.9', lvl: 1 }),
    C(11, 'lock', 'A lock whose waiting thread busy-waits is called a {{spinlock|spin lock}}; a lock whose waiting thread blocks is called a {{mutex}}.', { id: 'cloze:11:i3unbn', ref: 'L11 p.9', lvl: 1, lab: true }),
    C(11, 'requirements', 'If several threads want to enter a critical section, the lock must let one of them proceed. This correctness requirement is called {{progress}} (deadlock-freedom).', { id: 'cloze:11:6fycx1', ref: 'L11 p.11', lvl: 1 }),
    C(11, 'requirements', 'A lock guarantees that each waiting thread eventually gets into the critical section. This property is {{bounded waiting}}, which means no thread suffers {{starvation|being starved}}.', { id: 'cloze:11:10l49g6', ref: 'L11 p.11', lvl: 1 }),
    C(11, 'atomic', 'Test-And-Set is an atomic {{read-modify-write|read modify write|RMW}} instruction: it stores a new value into a memory location and returns the {{old|previous|original|prior}} value.', { id: 'cloze:11:fxcqrh', ref: 'L11 p.15', lvl: 1, lab: true }),
    C(11, 'compare-and-swap', 'Fill in the arguments so that this is a correct spinlock acquire (held = 0 means free): while (CompareAndSwap(&l->held, {{0}}, {{1}}));', { id: 'cloze:11:1o2v1ze', ref: 'L11 p.17', lvl: 2 }),
    C(11, 'ticket lock', 'In a ticket lock, a thread obtains myturn by applying the atomic operation {{Fetch-And-Add|FetchAndAdd|fetch and add|xadd}} to l->ticket, then spins until l->{{turn}} equals myturn.', { id: 'cloze:11:w5lqt3', ref: 'L11 p.18-19', lvl: 1 }),
    C(11, 'spinlock', 'A longer critical section raises the chance that the lock holder is interrupted by an {{involuntary}} context switch while other threads spin.', { id: 'cloze:11:16zv5e4', ref: 'L11 p.20', lvl: 2 }),

    C(11, 'interrupts', 'Disabling interrupts protects a critical section on one CPU because it blocks the external events that could trigger a {{context switch|context-switch|preemption}}.', { id: 'cloze:11:1sx7cmj', ref: 'L11 p.12', lvl: 1 }),

    /* ---------- true / false ---------- */
    TF(11, 'race', 'Because g++ is a single C statement, the CPU executes it atomically even under preemptive scheduling.', false, 'It compiles to load, add and store; a context switch can occur between any two of them.', { id: 'tf:11:1qm8c7t', ref: 'L11 p.4', lvl: 1 }),
    TF(11, 'race', 'In the interleaved g++ example, T1 can store an outdated value after being resumed because the register a0 holding its loaded value belongs to T1\'s own context.', true, 'a0 is saved and restored with T1, so T1 continues with the old value and its store overwrites T2\'s update.', { id: 'tf:11:1289v14', ref: 'L11 p.4', lvl: 2 }),
    TF(11, 'race', 'A programmer can remove a race condition by relying on the order in which the scheduler happens to run the threads.', false, 'Scheduling is not under the programmer\'s control; synchronization is needed.', { id: 'tf:11:ohs1fj', ref: 'L11 p.6', lvl: 1 }),
    TF(11, 'sharing', 'Each thread has its own stack, therefore it is impossible for one thread to reach another thread\'s local variable.', false, 'Locals are not shared by default, but a pointer to a local can be passed or stored. The lecture warns never to do this; the private stack is not protection.', { id: 'tf:11:llavv1', ref: 'L11 p.5', lvl: 2 }),
    TF(11, 'sharing', 'Race conditions on memory can arise only between threads of one process, because processes can never share memory.', false, 'Processes can also share memory (shmem).', { id: 'tf:11:1p5e2q2', ref: 'L11 p.5', lvl: 1 }),
    TF(11, 'critical section', 'Executing a critical section atomically means all-or-nothing execution with respect to other threads that use the same critical section.', true, 'Mutual exclusion makes the section appear indivisible: others wait on entry until it is left.', { id: 'tf:11:cqsg09', ref: 'L11 p.8', lvl: 1 }),
    TF(11, 'lock', 'If the lock is already held, acquire() returns immediately and reports failure so the caller can enter anyway.', false, 'acquire() does not return until the caller holds the lock (it spins or blocks).', { id: 'tf:11:c5zcou', ref: 'L11 p.9', lvl: 1 }),
    TF(11, 'lock', 'A lock is an object in memory that starts out free and can be held by at most one thread at a time.', true, 'That is the lecture\'s lock interface.', { id: 'tf:11:14andkm', ref: 'L11 p.9', lvl: 1 }),
    TF(11, 'lock', 'In the lecture\'s lock interface, release() only marks the lock free and has no responsibility toward threads waiting in acquire().', false, 'release() unlocks and also wakes up any thread waiting in acquire().', { id: 'tf:11:17dtq4q', ref: 'L11 p.9', lvl: 2 }),
    TF(11, 'requirements', 'A lock in which some thread always gets in, but one particular waiter can be passed over forever, satisfies progress but not bounded waiting.', true, 'Progress: somebody proceeds. Bounded waiting: each waiter eventually proceeds.', { id: 'tf:11:1bsrc50', ref: 'L11 p.11', lvl: 2 }),
    TF(11, 'interrupts', 'A lock implemented only with cli() and sti() must keep a held flag in the lock structure to record who is inside.', false, 'There is no state associated with this lock; it only disables and enables interrupts.', { id: 'tf:11:11gysq4', ref: 'L11 p.12', lvl: 2 }),
    TF(11, 'interrupts', 'Once one core executes cli(), threads on the other cores cannot enter a critical section protected the same way.', false, 'Interrupt disabling is per CPU. Other cores keep running and can disable their own interrupts, so it is insufficient on multiprocessors.', { id: 'tf:11:hw1fzd', ref: 'L11 p.12-13', lvl: 1, lab: true }),
    TF(11, 'test-and-set', 'In the Test-And-Set spinlock, a call TestAndSet(&l->held, 1) that returns 1 leaves the lock held, exactly as it was.', true, 'Writing 1 over 1 changes nothing; the return value tells the caller to keep spinning.', { id: 'tf:11:1apceqd', ref: 'L11 p.15-16', lvl: 2 }),
    TF(11, 'compare-and-swap', 'CompareAndSwap writes the new value to memory on every call and only its return value depends on the expected value.', false, 'It writes only when the old value equals the expected value; it returns the old value either way.', { id: 'tf:11:ahze00', ref: 'L11 p.17', lvl: 1 }),
    TF(11, 'ticket lock', 'In the lecture\'s ticket lock, release() can use an ordinary increment of turn because only the lock holder executes it.', true, 'Only one thread (the holder) updates turn, while acquirers compete on ticket with Fetch-And-Add.', { id: 'tf:11:6j354y', ref: 'L11 p.19', lvl: 3 }),
    TF(11, 'spinlock', 'On a single CPU, while a waiter is spinning on a lock, the thread that holds the lock cannot make progress.', true, 'The spinner occupies the CPU, so the holder is not running and the cycles are wasted.', { id: 'tf:11:3pbkue', ref: 'L11 p.20', lvl: 2 }),

    /* ---------- select all ---------- */
    M(11, 'race', 'Two ATM threads each run: balance = get_balance(); balance -= 100,000; put_balance(balance). The shared balance is 1,000,000. T1 is preempted after subtracting, T2 runs all three steps, then T1 resumes. Which statements are correct?', [
      'The final balance is 800,000',
      'Both threads read 1,000,000',
      'T1 re-reads the balance when it resumes, before writing',
      'The final balance is 900,000, so one withdrawal is lost',
    ], 'bd', 'b and d: T1 had already computed 900,000 from the old value and writes it over T2\'s 900,000. It does not re-read.', { id: 'mcq:11:7nmxzv', ref: 'L11 p.2-3', lvl: 1 }),
    M(11, 'sharing', 'Multiple threads run f(). Assume no pointer to any local variable is ever passed out. Which objects are shared among the threads?', [
      'The variable g',
      'The local variable x',
      'The pointer variable p itself',
      'An object that was allocated with malloc and whose address is stored in g',
    ], 'ad', 'g is in static data and the heap object is reachable through g. x and the variable p are locals on each thread\'s own stack.', { id: 'mcq:11:p7se4b', ref: 'L11 p.5', lvl: 2, code: 'int *g;\nvoid f(void) {\n  int x = 0;\n  int *p = malloc(sizeof(int));\n  g = p;   /* address stored for others */\n}' }),
    M(11, 'kernel', 'Which of these can execute concurrently inside a kernel and therefore may access shared kernel data at the same time?', [
      'The compiler while it translates the kernel source',
      'System call handlers serving user threads',
      'Interrupt handlers triggered by the timer, keyboard or disk',
      'Background kernel threads',
    ], 'bcd', 'The kernel is itself a large concurrent program: system call handlers, interrupt handlers and background kernel threads. The compiler is not a runtime entity in the kernel.', { id: 'mcq:11:fuqdh9', ref: 'L11 p.7', lvl: 1 }),
    M(11, 'lock', 'T1 and T2 both run: acquire(lock); S1; S2; S3; release(lock). T1 acquires first on a preemptive system. Which can happen?', [
      'T1 is context-switched out between S2 and S3 while still holding the lock',
      'T2 calls acquire() while T1 is still inside the critical section',
      'T2 executes its S1 between T1\'s S2 and S3',
      'T2\'s acquire() returns before T1 calls release()',
    ], 'ab', 'A lock does not prevent preemption (a) or the attempt to acquire (b). It prevents T2 from entering, so c and d cannot happen.', { id: 'mcq:11:mdq32b', ref: 'L11 p.9-10', lvl: 2, lab: true }),
    M(11, 'requirements', 'A broken lock never lets any thread into the critical section, even when several are waiting and nobody is inside. Which statements are correct?', [
      'It violates mutual exclusion',
      'It satisfies mutual exclusion',
      'It violates progress',
      'It satisfies bounded waiting',
    ], 'bc', 'No two threads are ever inside, so mutual exclusion holds trivially. Nobody proceeds, so progress fails, and waiters never enter, so bounded waiting fails too.', { id: 'mcq:11:9n1ro', ref: 'L11 p.11', lvl: 2 }),
    M(11, 'requirements', 'Which belong to the criteria the lecture uses to evaluate a lock, beyond the correctness requirements?', [
      'Whether each thread gets a fair chance at acquiring the lock',
      'The size of the stack of each waiting thread',
      'Time overhead when there is no contention',
      'Time overhead when several threads (possibly on multiple CPUs) contend',
    ], 'acd', 'Besides correctness, the lecture lists fairness and performance, the latter both without and with contention.', { id: 'mcq:11:1ez63f', ref: 'L11 p.11', lvl: 1 }),
    M(11, 'interrupts', 'A kernel protects critical sections by disabling interrupts. Which are drawbacks of this approach?', [
      'It is insufficient on multiprocessor systems',
      'A long critical section can delay or lose important timer or disk interrupts',
      'It cannot protect a critical section even on a single CPU',
      'On modern CPUs it is slower than using atomic instructions',
    ], 'abd', 'c is wrong: on a single processor it does work, because no event can trigger a context switch inside the section.', { id: 'mcq:11:1hvbp5n', ref: 'L11 p.13', lvl: 1, lab: true }),
    M(11, 'interrupts', 'Why is disabling interrupts not offered to user programs as a general locking mechanism?', [
      'A user thread could disable interrupts and loop forever, so the OS would not regain the CPU through the timer',
      'User code has no critical sections',
      'The instruction would work only on multiprocessor systems',
      'Disabling interrupts would automatically make all of memory read-only',
    ], 'a', 'It is available only to the kernel: handing it to users would let them take away the timer interrupt that the OS relies on.', { id: 'mcq:11:cvyjhp', ref: 'L11 p.13', lvl: 2 }),
    M(11, 'interrupts', 'acquire() is just cli() and release() is just sti(). Code does: acquire(A); acquire(B); release(B); X; release(A). On one CPU, which statements are correct?', [
      'Interrupts stay disabled while X runs because lock A is still held',
      'Interrupts are enabled while X runs',
      'The code at X is still protected against a timer-driven context switch',
      'Counting the nesting depth and re-enabling only at the outermost release would fix this',
    ], 'bd', 'release(B) calls sti() and enables interrupts too early (b), so X is unprotected although A is logically held. xv6-style push_off()/pop_off() count the nesting (d).', { id: 'mcq:11:7myega', ref: 'L11 p.12', lvl: 3 }),
    M(11, 'naive lock', 'acquire() is: while (l->held); l->held = 1; where held is an ordinary variable. Which statements are correct?', [
      'Two threads can both see held == 0 and both enter the critical section',
      'It is correct on a single CPU even with preemptive scheduling',
      'The lock variable is itself a shared resource, so testing and setting it must be atomic',
      'A waiter blocks and consumes no CPU while held is 1',
    ], 'ac', 'The gap between the test and the set lets another thread slip in, also on one CPU if preempted there. A waiter busy-waits.', { id: 'mcq:11:13kiq9b', ref: 'L11 p.14', lvl: 2 }),
    M(11, 'atomic', 'Which lock implementations provide mutual exclusion on a multiprocessor?', [
      'Disabling interrupts on the local CPU',
      'A spinlock built on Test-And-Set',
      'A spinlock built on Compare-And-Swap',
      'A held flag tested and set with ordinary loads and stores',
    ], 'bc', 'The atomic read-modify-write instructions make test and set indivisible across cores. Local interrupt disabling and plain load/store do not.', { id: 'mcq:11:crld9', ref: 'L11 p.13-17', lvl: 1 }),
    M(11, 'spinlock', 'Which statements describe spinlocks as summarized in the lecture?', [
      'A waiting thread voluntarily sleeps until release() wakes it',
      'Shorter critical sections lead to longer spinning',
      'Spinning wastes CPU cycles',
      'They are primitive mechanisms used to build higher-level synchronization constructs',
    ], 'cd', 'Longer critical sections mean longer spins. Sleeping until woken describes a blocking lock.', { id: 'mcq:11:rntgev', ref: 'L11 p.20', lvl: 1 }),
    M(11, 'ticket lock', 'Which statements about the ticket lock are correct?', [
      'Waiters block in the kernel instead of spinning',
      'Each arriving thread gets a distinct number because ticket is incremented atomically',
      'It provides bounded waiting',
      'A thread that arrived later may enter before an earlier ticket holder if it checks turn first',
    ], 'bc', 'Threads enter strictly in ticket order (turn advances by one per release). Waiters spin on turn.', { id: 'mcq:11:yu8mcy', ref: 'L11 p.18-19', lvl: 2 }),
    M(11, 'hw/sw', 'In building locks, which statement best describes the split between hardware and software?', [
      'Hardware decides which thread should get the lock and how long it waits; software only runs the critical section',
      'Hardware provides atomic instructions; software defines what the lock means and how threads wait',
      'Hardware needs no support, because ordinary loads and stores are sufficient',
      'Software makes any C statement atomic through the compiler alone',
    ], 'b', 'Atomicity comes from hardware instructions such as xchg, cmpxchg and xadd; the lock semantics and waiting policy are software.', { id: 'mcq:11:db1i72', ref: 'L11 p.15', lvl: 2 }),

    /* ---------- calculation ---------- */
    N(11, 'race', 'A global g is 100. Two threads each execute g++ exactly once, with no synchronization (load, add, store). What is the smallest possible final value of g?', 101, 'Both load 100, both compute 101 and store 101: one update is lost. The other possible result is 102.', { id: 'calc:11:1321ssb', ref: 'L11 p.4', lvl: 1 }),
    N(11, 'race', 'The balance is 500,000. T1 withdraws 50,000 and T2 withdraws 80,000, each doing read, subtract, write without a lock. T1 is preempted after subtracting, T2 runs all three steps, then T1 writes. What is the final balance?', 450000, 'T1 computed 500,000 - 50,000 = 450,000 from the old value. T2 writes 420,000, then T1 overwrites it with 450,000. (Correct serial result: 370,000.)', { id: 'calc:11:1tczd4a', ref: 'L11 p.2-3', lvl: 2 }),
    N(11, 'ticket lock', 'A ticket lock currently has ticket = 12 and turn = 9, and the thread whose number is 9 holds the lock. How many threads are spinning?', 2, 'Numbers handed out and not yet finished: 9, 10, 11 = 12 - 9 = 3. One is the holder, so 10 and 11 spin: 2.', { id: 'calc:11:4npo7a', ref: 'L11 p.19', lvl: 2 }),
    N(11, 'ticket lock', 'A ticket lock has ticket = 15 and turn = 11 (the lock is held). A new thread now calls acquire(). How many release() calls must occur before it enters?', 4, 'Its myturn is 15 (ticket becomes 16). turn must go from 11 to 15, and each release adds 1: 4 releases.', { id: 'calc:11:2ob25n', ref: 'L11 p.19', lvl: 2 }),
  ]);
})();
