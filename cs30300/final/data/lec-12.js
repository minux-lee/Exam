/* Lecture 12: condition variables and semaphores */
(function () {
  const { C, TF, M, N } = QZ.mk;
  QZ.add([
    /* ---------- cloze ---------- */
    C(12, 'sync types', 'Keeping only one thread at a time inside a critical section is mutual exclusion. The other kind of synchronization, where one thread pauses until another completes some action, is called waiting for {{events|event|an event}}.', { id: 'cloze:12:y9vx5w', ref: 'L12 p.2', lvl: 1 }),
    C(12, 'producer-consumer', 'In the producer/consumer family, the case with exactly one producer and one consumer is provided by UNIX {{pipes|pipe}}.', { id: 'cloze:12:t0hcmd', ref: 'L12 p.3', lvl: 1 }),
    C(12, 'condition variable', 'A condition variable is used together with a mutex. The mutex is a {{blocking|sleeping|sleep}} lock: a thread that finds it held by another thread does not keep spinning.', { id: 'cloze:12:1hm82u', ref: 'L12 p.6', lvl: 1 }),
    C(12, 'condition variable', '`cond_wait(&cv, &m)` releases `m` and puts the caller to sleep as one {{atomic|indivisible|atomically|uninterruptible}} step, so nothing can slip in between the two actions.', { id: 'cloze:12:19u63eu', ref: 'L12 p.7', lvl: 1, lab: true }),
    C(12, 'condition variable', 'A thread woken from `cond_wait(&cv, &m)` cannot return from the call until it has {{reacquired|re-acquired|acquired|locked|relocked|re-locked|reacquire|acquire}} `m`.', { id: 'cloze:12:2e0py', ref: 'L12 p.7', lvl: 1 }),
    C(12, 'condition variable', 'Several threads sleep on `cv` and all of them must be woken at once. The operation to call is {{cond_broadcast|pthread_cond_broadcast|broadcast|cond_broadcast(&cv)|pthread_cond_broadcast(&cv)}}.', { id: 'cloze:12:vjtr8w', ref: 'L12 p.7', lvl: 1 }),
    C(12, 'memoryless', 'The only internal state of a condition variable is a {{queue|wait queue|waiting queue|list}} of waiting threads, so an earlier `cond_signal` that found nobody waiting leaves no trace.', { id: 'cloze:12:41sm2f', ref: 'L12 p.9', lvl: 1 }),
    C(12, 'requirements', 'Among the correctness requirements, progress means the lock is {{deadlock|dead-lock}}-free, while bounded waiting means it is {{starvation|starve}}-free.', { id: 'cloze:12:19co2cn', ref: 'L12 p.10', lvl: 1 }),
    C(12, 'bounded buffer CV', 'In the two-CV bounded buffer with condition variables named `full` and `empty`, a producer that finds no room sleeps on the one named {{full}} and, after inserting an item, signals the one named {{empty}}.', { id: 'cloze:12:193liue', ref: 'L12 p.13', lvl: 2 }),
    C(12, 'semaphore', 'A semaphore is an object holding an {{integer|int}} value; for this reason, unlike a condition variable, it has {{memory|state}}.', { id: 'cloze:12:1h23z8f', ref: 'L12 p.15', lvl: 1, lab: true }),
    C(12, 'semaphore', 'In Dijkstra\'s short names, `sem_wait()` / `down()` is the {{P|P()}} operation and `sem_post()` / `up()` is the {{V|V()}} operation.', { id: 'cloze:12:1xp2gxz', ref: 'L12 p.15', lvl: 1 }),
    C(12, 'semaphore impl', 'In the queue-based semaphore, `signal()` first increments `value` and then wakes a queued process only if the new value satisfies: value {{<=|≤|=<}} 0 (give the comparison operator).', { id: 'cloze:12:4ihlrf', ref: 'L12 p.16', lvl: 2, lab: true }),
    C(12, 'semaphore uses', 'A semaphore initialized to 1 and used for mutual exclusion is called a {{binary}} semaphore; one initialized to N to hand out N units of a resource is a {{counting}} semaphore.', { id: 'cloze:12:18ht1wr', ref: 'L12 p.17', lvl: 1, lab: true }),
    C(12, 'semaphore uses', 'A parent must block in `ThreadJoin` (`sem_wait(&T)`) until the child runs `ThreadFinish` (`sem_post(&T)`). `T` has to be initialized to {{0|zero}}.', { id: 'cloze:12:1afs2nv', ref: 'L12 p.18', lvl: 1, lab: true }),
    C(12, 'sem vs CV', 'Anything built with semaphores can also be built with mutexes plus condition variables, because the two have the same {{expressive power|expressiveness|power of expression}}.', { id: 'cloze:12:4ow6e9', ref: 'L12 p.20', lvl: 1 }),

    /* ---------- true / false ---------- */
    TF(12, 'producer-consumer', 'A shared buffer lets a producer and a consumer that run at different rates proceed without an explicit handoff for every item.', true, 'The tasks are independent and are not serialized one behind the other; the buffer decouples them.', { id: 'tf:12:kpzofl', ref: 'L12 p.3', lvl: 1 }),
    TF(12, 'producer-consumer', 'In a lock-only bounded buffer where `put` does `if (count < MAX) { insert }` between acquire and release, a `put` on a full buffer returns without storing the item, so that item is lost.', true, 'The body is skipped and the lock is released; nothing makes the producer wait. A lock alone gives no way to wait for an event.', { id: 'tf:12:1cw9jtj', ref: 'L12 p.4', lvl: 1 }),
    TF(12, 'producer-consumer', 'A consumer that sleeps for 1 second whenever `tryget()` returns NULL is woken as soon as a producer inserts an item.', false, 'Sleep-polling wakes on its timer, not on the event. Waking the consumer when an item is ready needs another primitive.', { id: 'tf:12:mpxxph', ref: 'L12 p.5', lvl: 1 }),
    TF(12, 'condition variable', '`cond_wait(&cv, &m)` is meant to be called by a thread that does not yet hold `m`, because the call acquires `m` before going to sleep.', false, 'It is assumed the caller already holds m. The call releases m while sleeping and reacquires it before returning.', { id: 'tf:12:1powtlb', ref: 'L12 p.7', lvl: 1, lab: true }),
    TF(12, 'condition variable', 'T1 calls `cond_signal` while still holding mutex `m`. The thread it wakes from `cond_wait(&cv, &m)` cannot return from that call before `m` is released and it manages to reacquire it.', true, 'Being woken is not enough: cond_wait must reacquire m before returning, and T1 still holds it.', { id: 'tf:12:t3ccoq', ref: 'L12 p.7', lvl: 2 }),
    TF(12, 'condition variable', 'Calling `cond_broadcast` on a condition variable that has no waiting threads just returns and has no effect.', true, 'Nothing is recorded; a thread that waits later is not affected.', { id: 'tf:12:11y9etk', ref: 'L12 p.7, p.9', lvl: 1 }),
    TF(12, 'condition variable', 'Because `cond_wait` releases the mutex by itself, the shared state that makes up the waited-for condition may safely be modified outside any critical section.', false, 'Conditions related to a CV must be manipulated inside the critical section protected by the mutex.', { id: 'tf:12:qd8jwr', ref: 'L12 p.6', lvl: 2 }),
    TF(12, 'requirements', 'A lock that satisfies progress (some thread among those wanting to enter gets in) therefore also guarantees that each waiting thread eventually enters.', false, 'The second guarantee is bounded waiting. With progress only, the same threads may keep winning while another starves.', { id: 'tf:12:djbato', ref: 'L12 p.10', lvl: 2 }),
    TF(12, 'requirements', 'The performance of a lock is judged by its time overhead both when there is contention and when there is none.', true, 'Both cases are considered (possibly on multiple CPUs).', { id: 'tf:12:15hv5kp', ref: 'L12 p.10', lvl: 1 }),
    TF(12, 'semaphore', 'A user program may read a semaphore\'s integer value directly and use it to decide whether calling `wait` would block.', false, 'The state cannot be directly accessed by the user program; it only determines how wait and signal behave.', { id: 'tf:12:rsfy8i', ref: 'L12 p.15', lvl: 1 }),
    TF(12, 'semaphore', 'One `Signal()` on a semaphore wakes every thread that is waiting on it.', false, 'Signal increments the value and wakes a single waiter.', { id: 'tf:12:bzjs2m', ref: 'L12 p.15-16', lvl: 1, lab: true }),
    TF(12, 'semaphore impl', 'With the queue-based implementation, a `wait()` on a semaphore whose value is 1 returns without blocking.', true, 'The value drops to 0, and a process blocks only if the value becomes negative.', { id: 'tf:12:1wox658', ref: 'L12 p.16', lvl: 1 }),
    TF(12, 'semaphore impl', 'The semaphore `wait()` and `signal()` bodies need no extra protection from each other, since each one only changes a single integer by one.', false, 'Both are critical sections (value update, test and queue operation) and must execute atomically with respect to each other.', { id: 'tf:12:5imsjf', ref: 'L12 p.16', lvl: 2, lab: true }),
    TF(12, 'sem vs CV', 'In a semaphore built from a mutex, a CV and a counter `v`, where `sema_wait` runs `while (v <= 0) cond_wait(...)` before `v--`, `v` never becomes negative (assume it is initialized to a non-negative value).', true, 'The decrement happens only after v > 0 has been checked. The queue-based version decrements first, so its value can go negative.', { id: 'tf:12:1umm470', ref: 'L12 p.20', lvl: 2 }),
    TF(12, 'primitives', 'Disabling interrupts is a synchronization method that ordinary user programs on a multicore machine can use in place of a mutex.', false, 'It is only for the kernel on a single CPU.', { id: 'tf:12:161r1a6', ref: 'L12 p.21', lvl: 1 }),

    TF(12, 'sync types', 'Handing non-critical work to a background thread that runs when the CPU is idle is an example of the waiting-for-events kind of synchronization.', true, 'Along with producer/consumer and pipelines, deferred background work is an example where a thread waits for something to happen.', { id: 'tf:12:dvq0cf', ref: 'L12 p.2', lvl: 1 }),
    TF(12, 'semaphore', 'A semaphore is a higher-level synchronization primitive than a lock, and it does not require busy waiting.', true, 'It has an integer value and lets waiters block instead of spinning.', { id: 'tf:12:gbbhrw', ref: 'L12 p.15', lvl: 1, lab: true }),

    /* ---------- select-all MCQ ---------- */
    M(12, 'sync types', 'Select all situations that are mainly about **waiting for an event**, rather than only about mutual exclusion.', [
      'Two threads must not update a shared `count` at the same moment',
      'A consumer must not continue until some producer has made an item available',
      'A parent thread must not continue until its child thread has terminated',
      'A pipeline stage must not process data until the previous stage has produced it',
    ], 'bcd', '(b), (c), (d) require another thread to complete an action first. (a) only asks for one thread at a time in a critical section.', { id: 'mcq:12:1wt0f4c', ref: 'L12 p.2', lvl: 1 }),
    M(12, 'producer-consumer', 'Producer: `put()` inserts only `if (count < MAX)`. Consumer: `get()` returns an item only `if (count > 0)`, else NULL. Both bodies run under one lock; there is no other primitive. The consumer loops: `tmp = get(); if (tmp == NULL) sleep(1); else print(tmp);`. Select all correct statements.', [
      'If the producer is much faster than the consumer, some items can be lost',
      'A longer sleep reduces wasted checks but can delay handling a newly inserted item',
      'The lock prevents `put` and `get` from updating `count` at the same time',
      'A producer calling `put` on a full buffer is put to sleep by the lock until space appears',
    ], 'abc', 'A full-buffer put silently skips the insert, so (d) is wrong. The lock gives mutual exclusion (c) but no waiting for events; polling trades latency against CPU waste (b).', { id: 'mcq:12:f0iwsx', ref: 'L12 p.4-5', lvl: 2 }),
    M(12, 'condition variable', 'Thread T holds mutex `m` and calls `cond_wait(&cv, &m)`. Select all correct statements.', [
      'T keeps `m` while asleep so the condition cannot change',
      'T releases `m`, allowing another thread to enter the critical section and change the condition',
      'When `cond_wait` returns in T, T holds `m` again',
      'If a signal was sent to `cv` before this call while nobody was waiting, this call returns immediately',
    ], 'bc', 'The mutex is released atomically with sleeping and reacquired before return. A CV does not remember earlier signals.', { id: 'mcq:12:gko17n', ref: 'L12 p.7, p.9', lvl: 1, lab: true }),
    M(12, 'memoryless', 'T2 should continue only after T1 has finished its job. `m` and `c` are a mutex and a CV, and `done` starts at 0. Which T2 / T1 pairs work in **every** ordering of the two threads? Select all.', [
      'T2: lock; cond_wait(&c,&m); unlock.   T1: lock; cond_signal(&c); unlock.',
      'T2: lock; while (done == 0) cond_wait(&c,&m); unlock.   T1: lock; done = 1; cond_signal(&c); unlock.',
      'T2: lock; while (done == 0) cond_wait(&c,&m); unlock.   T1: lock; cond_signal(&c); unlock.',
      'T2: lock; cond_wait(&c,&m); unlock.   T1: lock; cond_broadcast(&c); unlock.',
    ], 'b', 'Only (b) records the event in a state variable. In (a) and (d) a signal or broadcast sent first is lost and T2 sleeps forever. In (c) done is never set, so T2 can never leave the loop.', { id: 'mcq:12:10srme8', ref: 'L12 p.6-9', lvl: 2 }),
    M(12, 'requirements', 'Three threads repeatedly compete for a lock, and at most one is ever inside the critical section. T1 and T2 keep entering, but T3 never gets in. Select all requirements that are satisfied.', [
      'Bounded waiting',
      'Mutual exclusion',
      'Fairness',
      'Progress',
    ], 'bd', 'Only one thread is inside (mutual exclusion) and some thread keeps entering (progress). T3 starves, so bounded waiting is violated, and it never gets a fair chance.', { id: 'mcq:12:q06wi4', ref: 'L12 p.10', lvl: 2, lab: true }),
    M(12, 'bounded buffer CV', 'One mutex, one CV; `get` does `if (buffer empty) cond_wait(&cv,&m);` then removes an item. C1 finds the buffer empty and waits. P inserts one item and signals. Before C1 reacquires the mutex, C2 calls `get` and takes the item. Select all correct statements.', [
      '`cond_signal` guarantees that C1 runs before any other thread can take the mutex, so C2 cannot get in',
      'C1 later returns from `cond_wait` and removes from an empty buffer',
      'The bug is that C1 does not test the condition again after waking',
      'Replacing `if` with `while` makes C1 test again and go back to sleep',
    ], 'bcd', 'Between being woken and reacquiring the mutex another thread may change the condition. A woken thread must recheck it in a loop.', { id: 'mcq:12:bqlbnx', ref: 'L12 p.11-12', lvl: 2 }),
    M(12, 'bounded buffer CV', 'Capacity 1, one CV, `while` loops. C1 and C2 sleep on an empty buffer. P puts an item and signals (waking C1), then calls `put` again and sleeps because the buffer is full. C1 takes the item and signals; this signal wakes C2. C1 then exits. Select all correct statements.', [
      'C2 removes an item from the empty buffer despite the `while` loop',
      'C2 rechecks the condition, finds the buffer empty and sleeps again',
      'The signal that woke C2 is saved and will wake P next',
      'P stays asleep although the buffer now has a free slot',
    ], 'bd', 'With a single CV the signal can go to the wrong kind of thread. Then C2 and P both sleep and no one will wake them: progress is violated.', { id: 'mcq:12:11e0rev', ref: 'L12 p.12', lvl: 3 }),
    M(12, 'bounded buffer CV', 'Which changes does the third bounded-buffer attempt rely on to become a working solution, compared with `if` plus a single CV? Select all.', [
      'Waiting threads recheck the condition in a `while` loop',
      'The mutex is removed because the CVs already give mutual exclusion',
      'Producers and consumers wait on two different CVs',
      'Each side signals the CV on which the other side waits',
    ], 'acd', 'The final version uses while + two CVs (producer waits on one, consumer on the other, each signals the other). The mutex stays.', { id: 'mcq:12:1bgjr9p', ref: 'L12 p.13', lvl: 1 }),
    M(12, 'sem vs CV', 'Select all statements that are true of a semaphore but **not** of a condition variable.', [
      'It stores an integer value that persists between operations',
      'It has a place for threads to wait without busy waiting',
      'A signal/post made while no thread waits changes how a later wait behaves',
      'Its operations can make a thread sleep',
    ], 'ac', 'Both can block threads without busy waiting. Only the semaphore has memory (a value), so an early post is not lost.', { id: 'mcq:12:1m2vmf2', ref: 'L12 p.9, p.15, p.18', lvl: 2, lab: true }),
    M(12, 'semaphore impl', 'Queue-based semaphore (`value--; if (value < 0) block` / `value++; if (value <= 0) wake one`). The current value is -2. Select all correct statements.', [
      'The next `wait()` returns immediately because the value is nonzero',
      'The next `signal()` wakes both waiting processes',
      'Two processes are waiting in the queue',
      'The next `signal()` makes the value -1 and wakes one process',
    ], 'cd', 'A negative value has magnitude equal to the number of waiters. A further wait gives -3 and blocks; one signal wakes only one process.', { id: 'mcq:12:1sdjz1z', ref: 'L12 p.16', lvl: 2, lab: true }),
    M(12, 'semaphore impl', 'The bodies of `wait()` and `signal()` must be atomic with respect to each other. Select all appropriate ways for a kernel to achieve this.', [
      'On a single CPU, disable interrupts around the bodies',
      'Declare `value` as a local variable of each caller',
      'On a multicore, only disable interrupts on the calling CPU and nothing else',
      'On a multicore, guard the bodies with a short spinlock built from atomic instructions, released before blocking',
    ], 'ad', 'The semaphore is built from a lower-level primitive. Disabling interrupts on one CPU does not stop other cores, and a local value would not be shared.', { id: 'mcq:12:fuofjb', ref: 'L12 p.16, p.21', lvl: 2 }),
    M(12, 'bounded buffer sem', 'Bounded buffer: `mutex = 1`, `empty = N`, `full = 0`; `put` does wait(empty), wait(mutex), insert, post(mutex), post(full); `get` is the mirror image. Select all correct statements.', [
      '`empty` counts free slots, and a producer blocks on it when the buffer is full',
      '`full` counts filled slots, and a producer waits on it before inserting',
      '`mutex` is a binary semaphore that gives mutual exclusion on the buffer',
      'After inserting, a producer posts `full`, which can wake a blocked consumer',
    ], 'acd', 'A producer waits on empty and posts full; the consumer waits on full and posts empty.', { id: 'mcq:12:b8xfko', ref: 'L12 p.19', lvl: 1, lab: true }),
    M(12, 'bounded buffer sem', 'In `put`, the first two lines are swapped to `sem_wait(&mutex); sem_wait(&empty);`. `get` is unchanged (wait(full), wait(mutex), ...). A producer calls `put` on a full buffer, then a consumer calls `get`. Select all correct statements.', [
      'The producer sleeps on `empty` while holding `mutex`',
      'The consumer passes `wait(full)` but blocks on `mutex`',
      'The consumer\'s `post(empty)` soon runs and wakes the producer',
      'Neither thread can make progress: deadlock',
    ], 'abd', 'The consumer never reaches post(empty) because it needs mutex first. Wait on the resource semaphore before taking the mutex.', { id: 'mcq:12:626wfi', ref: 'L12 p.19', lvl: 3, lab: true }),
    M(12, 'sem vs CV', 'Semaphore from mutex + CV: `sema_wait`: lock; `while (v <= 0) cond_wait(&c,&m);` `v--;` unlock. `sema_signal`: lock; `v++; cond_signal(&c);` unlock. Select all correct statements.', [
      'If `sema_signal` runs before any `sema_wait`, the increment of `v` preserves the event',
      'The counter `v` supplies the memory that a CV alone lacks',
      '`cond_wait` releases the mutex, so a signaler can get in and increment `v`',
      '`sema_signal` could skip the mutex because `v++` is a single C statement',
    ], 'abc', 'The state variable v under the mutex remembers signals. v++ is shared-state manipulation and must stay inside the critical section.', { id: 'mcq:12:jyhiex', ref: 'L12 p.20', lvl: 2, lab: true }),

    /* ---------- calculation ---------- */
    N(12, 'condition variable', '6 threads are asleep in `cond_wait` on the same CV. Then `cond_signal` is called twice (no other threads arrive, and there are no other wakeups). How many threads are still waiting on the CV?', 4, 'Each signal wakes one waiter: 6 - 2 = 4.', { id: 'calc:12:1sgicwm', ref: 'L12 p.7', lvl: 1 }),
    N(12, 'semaphore impl', 'Queue-based semaphore (decrement first, block if negative), initialized to 1. Five different threads each call `wait()` once and nobody signals. The final value is negative. Enter its **absolute value**.', 4, 'value = 1 - 5 = -4. One thread passed and 4 are queued.', { id: 'calc:12:zw34ul', ref: 'L12 p.16', lvl: 1, lab: true }),
    N(12, 'semaphore uses', 'A counting semaphore is initialized to 3 (3 resource units). 8 threads call `sem_wait` once each, then 2 of the threads that got a unit call `sem_post`. How many threads are still blocked?', 3, '3 pass at once and 5 block. Each of the 2 posts wakes one blocked thread: 5 - 2 = 3.', { id: 'calc:12:1qsguab', ref: 'L12 p.16-17', lvl: 2, lab: true }),
    N(12, 'bounded buffer sem', 'Bounded buffer with `empty = N`, `full = 0`, `mutex = 1` and N = 10. After 7 calls to `put` and 3 calls to `get` have all completed (nobody is in progress or blocked), what is the value of `empty`?', 6, 'Items in the buffer = 7 - 3 = 4, so empty = 10 - 4 = 6 (and full = 4).', { id: 'calc:12:1mgoa8o', ref: 'L12 p.19', lvl: 1 }),
  ]);
})();

/* review follow-up: MEDIUM coverage gaps */
(function () {
  const { C, TF, M } = QZ.mk;
  QZ.add([
    M(12, 'pthreads', 'In the Pthreads pattern, `wait_example` does lock(&m), cond_wait(&c, &m), unlock(&m), and `signal_example` does lock(&m), cond_signal(&c), unlock(&m). Which statements are correct?', ['pthread_cond_wait receives the mutex so it can release it while sleeping', 'When pthread_cond_wait returns, the caller holds m again, so the final unlock is valid', 'wait_example must unlock m before calling pthread_cond_wait', 'pthread_cond_signal takes the mutex as an argument and hands it to the woken thread'], 'ab', 'cond_wait is called with the mutex held, releases it atomically with sleeping, and reacquires it before returning. signal takes only the CV.', { id: 'mcq:12:18ma2o8', ref: 'L12 p.7-8', lvl: 2, lab: true }),
  ]);
})();
