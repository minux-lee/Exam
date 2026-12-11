/* Lecture 13: concurrency bugs (deadlock, atomicity violation, order violation) */
(function () {
  const { C, TF, M, N } = QZ.mk;
  QZ.add([
    /* ---------- cloze ---------- */
    C(13, 'definition', 'In the deadlock model, any passive thing that a thread needs in order to do its job (CPU, disk space, memory, a lock) is called a {{resource|resources}}.', { id: 'cloze:13:1ph3ggh', ref: 'L13 p.4', lvl: 1 }),
    C(13, 'definition', 'A resource that the OS can take away from a thread is called {{preemptable|preemptible}}. One that has to stay with the thread is called {{non-preemptable|non-preemptible|not preemptable|not preemptible|unpreemptable|unpreemptible}}.', { id: 'cloze:13:mdfhgm', ref: 'L13 p.4', lvl: 1 }),
    C(13, 'definition', 'A thread that keeps waiting with no bound on how long is suffering {{starvation|starving}}. Deadlock is more specific: it is {{circular|cyclic}} waiting for resources.', { id: 'cloze:13:kx8vo8', ref: 'L13 p.4', lvl: 1 }),
    C(13, 'conditions', 'T1 already owns lock A and, with a separate later request, blocks for lock B while still keeping A. The necessary condition for deadlock illustrated here is {{wait while holding|hold and wait|hold-while-waiting|holding while waiting|wait-and-hold|hold wait}}.', { id: 'cloze:13:1stw5fx', ref: 'L13 p.6', lvl: 1 }),
    C(13, 'conditions', 'Once a thread has a lock, nobody can revoke its ownership until the thread itself releases it. This necessary condition for deadlock is called {{no preemption|nonpreemption|non-preemption|no preemptions}}.', { id: 'cloze:13:1ya9lip', ref: 'L13 p.6', lvl: 1 }),
    C(13, 'approaches', 'Designing the system so that a deadlock condition can never arise is the {{pro-active|proactive}} approach. Taking corrective action only after a deadlock has happened is the {{reactive}} approach.', { id: 'cloze:13:dqkule', ref: 'L13 p.7', lvl: 1 }),
    C(13, 'prevention', 'A kernel requires every code path to take its locks in one fixed global sequence. This rule, called lock {{ordering|order|hierarchy}}, removes the {{circular waiting|circular wait|cycle|circularity}} condition.', { id: 'cloze:13:21frcq', ref: 'L13 p.8', lvl: 1 }),
    C(13, 'prevention', 'To attack the no-preemption condition, a thread asks for its second lock with {{trylock|trylock()|try lock|try_lock|pthread_mutex_trylock}}, which reports an error instead of letting the thread wait forever.', { id: 'cloze:13:sk9xol', ref: 'L13 p.10', lvl: 1 }),
    C(13, 'prevention', 'Two threads each grab one lock, fail to get the other, release, and retry in perfect step. Both keep executing but neither ever finishes. This is called {{livelock|live lock|a livelock}}.', { id: 'cloze:13:13l6lxk', ref: 'L13 p.10', lvl: 2 }),
    C(13, 'recovery', 'If recovery aborts deadlocked processes one by one, then after every abort the system must run deadlock {{detection|detector|detection algorithm|cycle detection}} again to see whether a cycle remains.', { id: 'cloze:13:1pnmo6e', ref: 'L13 p.11', lvl: 1 }),
    C(13, 'recovery', 'A lock is forcibly taken from process P to break a deadlock. Since P was in the middle of its work, the system has to {{roll back|rollback|rolled back|rewind|restore}} P to a previous state.', { id: 'cloze:13:1wabaju', ref: 'L13 p.11', lvl: 1 }),
    C(13, 'atomicity', 'A thread checks that a shared pointer is non-NULL and then uses it, but another thread sets it to NULL in between. This bug is an {{atomicity}} violation.', { id: 'cloze:13:1pert9z', ref: 'L13 p.13', lvl: 1 }),
    C(13, 'order', 'A newly created thread dereferences a global pointer that its creator has not yet assigned. This bug is an {{order|ordering}} violation.', { id: 'cloze:13:1683r6d', ref: 'L13 p.14', lvl: 1 }),

    /* ---------- true / false ---------- */
    TF(13, 'definition', 'A mistake in synchronization can only stall the thread that contains the mistake; it cannot stop other processes from making progress.', false, 'Incorrect use of synchronization can block all processes: those that wait on each other can never make progress.', { id: 'tf:13:2j35v5', ref: 'L13 p.3', lvl: 1 }),
    TF(13, 'definition', 'A low-priority thread never gets the CPU because higher-priority threads keep running and finishing their work. This thread is therefore deadlocked.', false, 'It is starving. Others make progress and there is no circular wait. Every deadlocked thread starves, but not every starving thread is deadlocked.', { id: 'tf:13:1q00pgn', ref: 'L13 p.4', lvl: 1 }),
    TF(13, 'example', 'If thread A takes lock1 then lock2 and thread B takes lock2 then lock1, every execution of the two threads ends in deadlock.', false, 'Only some interleavings do (each holds its first lock before either gets its second). If A takes and releases both before B starts, both finish.', { id: 'tf:13:1a1r3b2', ref: 'L13 p.5', lvl: 1 }),
    TF(13, 'conditions', 'If a system guarantees that even one of circular waiting, wait-while-holding, or no preemption can never occur, it cannot deadlock.', true, 'Each condition is necessary, so removing any single one rules out deadlock.', { id: 'tf:13:1n10lak', ref: 'L13 p.7', lvl: 1 }),
    TF(13, 'conditions', 'In a program, threads sometimes hold one lock while waiting for another. Since wait-while-holding is a necessary condition, the program is deadlocked whenever this happens.', false, 'Necessary is not sufficient. With no circular wait the holder of the wanted lock eventually releases it.', { id: 'tf:13:g5enm8', ref: 'L13 p.6-7', lvl: 2 }),
    TF(13, 'graph', 'T1 holds L1. T2 wants L1 while holding L2. No thread wants L2, and T1 waits for nothing. This resource-allocation state is a deadlock.', false, 'There is no cycle: T1 can run and release L1, then T2 proceeds.', { id: 'tf:13:143pm3b', ref: 'L13 p.7', lvl: 1 }),
    TF(13, 'prevention', 'When all threads follow the same lock order, a thread can still block while holding one lock and waiting for another.', true, 'Lock ordering removes circular waiting only. Waiting while holding may still happen, but it cannot close a cycle.', { id: 'tf:13:18tb56h', ref: 'L13 p.8', lvl: 2 }),
    TF(13, 'prevention', 'Replacing every lock in a system with one global lock rules out circular waiting among locks, but costs concurrency.', true, 'With a single lock there is no second lock to form a cycle with, but unrelated work is now serialized.', { id: 'tf:13:qauwd4', ref: 'L13 p.8', lvl: 1 }),
    TF(13, 'prevention', 'A global lock_hold_all is held while a thread acquires its locks. The scheme still prevents deadlock if one code path grabs lock2 and then lock1 without ever taking lock_hold_all.', false, 'Every acquisition path must follow the rule. The bypassing path can hold lock2 while waiting for lock1, and a rule follower can hold lock1 while waiting for lock2.', { id: 'tf:13:2sceec', ref: 'L13 p.9', lvl: 3 }),
    TF(13, 'prevention', 'In the trylock-based pattern, a thread whose trylock on the second lock fails keeps the first lock while it retries the second.', false, 'It releases the first lock and jumps back to the beginning. Giving up what it holds is what breaks no preemption.', { id: 'tf:13:13xkg65', ref: 'L13 p.10', lvl: 1 }),
    TF(13, 'atomicity', 'Thread 1 holds lock m around both the NULL check and the use of a pointer. This fixes the bug even if Thread 2 sets the pointer to NULL without taking any lock.', false, 'Mutual exclusion works only if the writer takes the same lock; otherwise the write can still fall between check and use.', { id: 'tf:13:u0wsbl', ref: 'L13 p.13', lvl: 2 }),
    TF(13, 'order', 'If both the initializing thread and the using thread lock the same mutex around their accesses to a pointer (and do nothing else), the user can no longer read it before it is initialized.', false, 'A lock gives mutual exclusion, not order. The user may acquire the mutex first and read the uninitialized value.', { id: 'tf:13:rm1yeo', ref: 'L13 p.14', lvl: 2 }),
    TF(13, 'graph', 'T1, T2 and T3 each acquire two locks, one while holding the other, and no pair of threads ever takes the same two locks in opposite order. These three threads therefore cannot deadlock.', false, 'A cycle can span three threads: A then B, B then C, C then A. No pair is reversed, yet all three can wait in a circle. A single global order is needed.', { id: 'tf:13:1ss9vwh', ref: 'L13 p.7-8', lvl: 3 }),
    TF(13, 'prevention', 'T1 does: lock(A); if trylock(B) fails, unlock(A) and restart. T2 does: lock(B); lock(A). These two threads (using only A and B) can never deadlock.', true, 'T1 never blocks while holding a lock, so it cannot be part of a circular wait, even though the acquisition orders are opposite.', { id: 'tf:13:wul6jh', ref: 'L13 p.10', lvl: 3 }),

    /* ---------- select-all ---------- */
    M(13, 'example', 'Thread A: acquire lock1, acquire lock2, release both. Thread B: acquire lock2, acquire lock1, release both. Which partial schedules end in deadlock?', [
      'A runs to completion, then B runs',
      'A gets lock1; B gets lock2; B requests lock1; A requests lock2',
      'A gets lock1 and lock2; B then requests lock2; A continues',
      'B gets lock2; A gets lock1; A requests lock2; B requests lock1',
    ], 'bd', 'b and d leave each thread holding one lock and wanting the other. In c, B only waits until A releases lock2.', { id: 'mcq:13:wc0i2y', ref: 'L13 p.5', lvl: 1 }),
    M(13, 'conditions', 'Which statements about the necessary conditions for deadlock are correct?', [
      'Circular waiting: each thread in a set waits for a resource held by another thread of the set',
      'No preemption: the OS may revoke a held resource whenever another thread requests it',
      'Wait while holding: a thread keeps one resource while it waits for another one',
      'Preventing circular waiting is not enough unless the other conditions are removed too',
    ], 'ac', 'No preemption means ownership cannot be revoked until the holder releases. Removing any one condition is already enough.', { id: 'mcq:13:ljeh4a', ref: 'L13 p.6-7', lvl: 1 }),
    M(13, 'graph', 'Each option lists who holds and who wants each lock (unlisted locks are free). Which states are deadlocks?', [
      'T1 holds L1, wants L2; T2 holds L2, wants L3',
      'T1 holds L1, wants L2; T2 holds L2, wants L3; T3 holds L3, wants L1',
      'T1 and T2 both want L1; T3 holds L1 and wants nothing',
      'T1 holds L1, wants L2; T2 holds L2, wants L1; T3 holds L3, wants nothing',
    ], 'bd', 'Only b (three-thread cycle) and d (T1-T2 cycle, regardless of the running T3) contain a cycle. a and c end at a free lock or a running thread.', { id: 'mcq:13:jernf7', ref: 'L13 p.7', lvl: 2 }),
    M(13, 'approaches', 'Which of the following are reactive ways of dealing with deadlock?', [
      'Requiring a fixed lock acquisition order in the code',
      'Aborting a deadlocked process after the deadlock is detected',
      'Writing code so that all locks are obtained in one atomic step',
      'Forcing a process in a detected cycle to give up a lock',
    ], 'bd', 'a and c stop a condition from ever arising (pro-active). b and d act after the deadlock exists.', { id: 'mcq:13:1emuzd5', ref: 'L13 p.7, p.11', lvl: 2 }),
    M(13, 'prevention', 'Thread A acquires lock1 then lock2. Thread B acquires lock2 then lock1. Which changes, each applied alone, make deadlock impossible?', [
      'B releases lock1 before lock2, keeping its acquisition order',
      'B is rewritten to acquire lock1 first and then lock2',
      'Both threads hold a common lock G while acquiring lock1 and lock2, then release G',
      'A releases lock1 before lock2, keeping its acquisition order',
    ], 'bc', 'b imposes a fixed order; c makes acquisition of both locks atomic with respect to the other thread. Changing only release order leaves the hold-and-wait cycle reachable.', { id: 'mcq:13:1kauhs4', ref: 'L13 p.8-9', lvl: 2 }),
    M(13, 'prevention', 'Code is changed so that a global lock is held while each thread acquires all the locks it needs. Which are drawbacks of this approach?', [
      'A thread must know every lock it will need ahead of time',
      'Locks may be taken earlier and held longer than necessary, reducing concurrency',
      'It introduces a new circular wait between the original locks',
      'The global lock can become a bottleneck',
    ], 'abd', 'c is wrong: when everybody follows the rule, the scheme removes wait-while-holding among the original locks. Its costs are knowledge in advance, less concurrency and a bottleneck.', { id: 'mcq:13:1dch87n', ref: 'L13 p.9', lvl: 2 }),
    M(13, 'prevention', 'Which statements about the "trylock, and on failure release and retry" technique are correct?', [
      'Threads may repeatedly acquire and release without any of them progressing',
      'It guarantees that every thread eventually obtains both locks',
      'Work done while holding the first lock may have to be undone before releasing it',
      'Waiting a random time before retrying helps against repeated collisions',
    ], 'acd', 'No progress guarantee exists (livelock is possible), so b is false.', { id: 'mcq:13:12afpet', ref: 'L13 p.10', lvl: 2 }),
    M(13, 'recovery', 'A deadlock has been detected. Which statements about recovery are correct?', [
      'Aborting one process at a time requires running detection again after each abort',
      'After a resource is preempted, its former holder can simply continue with no rollback',
      'Resource preemption requires choosing which process and which resource to take',
      'The victim selection must avoid starving a process that keeps being picked',
    ], 'acd', 'The preempted process is left in an inconsistent intermediate state, so it must be rolled back.', { id: 'mcq:13:eem701', ref: 'L13 p.11', lvl: 1 }),
    M(13, 'atomicity', 'Thread 1 runs S1: if (p) and then S2: use(p). Thread 2 runs S3: p = NULL. Which locking plan removes the bug?', [
      'Lock m around S1, unlock, then lock m again around S2; S3 also under m',
      'Lock m around S1 through S2 as one region; S3 also under m',
      'Lock m1 around S1 through S2; S3 under a different lock m2',
      'Lock m around S3 only',
    ], 'b', 'S1 and S2 must be one critical section and the writer must use the same lock. In a, S3 can run in the gap between the two regions.', { id: 'mcq:13:1ejq171', ref: 'L13 p.13', lvl: 2 }),
    M(13, 'order', 'Thread 2 must not use pointer p before Thread 1 has assigned it. Which of these enforce that order in every execution?', [
      'Each thread locks mutex m around its access to p; nothing else is added',
      'Semaphore s starts at 0; T1 assigns p then posts s; T2 waits on s then uses p',
      'T1 assigns p, sets ready and signals cv under mutex m; T2, under m, waits on cv in a while loop until ready is set, then uses p',
      'Semaphore s starts at 1; T1 assigns p then posts s; T2 waits on s then uses p',
    ], 'bc', 'A mutex alone does not decide who goes first. With initial value 1 the wait of T2 can succeed before T1 has done anything.', { id: 'mcq:13:1wgu4xp', ref: 'L13 p.14', lvl: 2 }),
    M(13, 'patterns', 'Which scenarios are order violations?', [
      'A worker reads a configuration table that the main thread may not have built yet',
      'A thread checks a balance, another thread changes it, then the first one withdraws based on the old check',
      'A callback uses an object field on the assumption that the creating thread has already set it, but nothing makes it wait',
      'Two threads each hold one lock and wait for the lock held by the other',
    ], 'ac', 'a and c assume "X happens before Y" without enforcing it. b is an atomicity violation and d is a deadlock.', { id: 'mcq:13:1p6gxcq', ref: 'L13 p.12-14', lvl: 1 }),
    M(13, 'graph', 'T1 acquires A then B; T2 acquires B then C; T3 acquires C then A (each releases both at the end). Which changes, each applied alone, make deadlock impossible?', [
      'T3 acquires A then C instead',
      'T2 acquires C then B instead',
      'T1 releases A before B instead of B before A',
      'All three hold a common lock G while acquiring their two locks',
    ], 'abd', 'a gives edges A-B, B-C, A-C and b gives A-B, C-B, C-A: neither has a cycle. d removes wait-while-holding among A, B, C. Changing release order (c) keeps the cycle A-B-C-A.', { id: 'mcq:13:japymh', ref: 'L13 p.7-9', lvl: 3 }),

    /* ---------- calculation ---------- */
    N(13, 'recovery', 'Detection finds two separate wait cycles, {T1, T2} and {T3, T4, T5}, sharing no thread or lock. Recovery aborts one process at a time until no cycle remains, choosing only processes that are on a cycle. How many processes are aborted?', 2, 'One abort breaks one cycle. Cycle {T1,T2} needs 1 abort and cycle {T3,T4,T5} needs 1 abort: 2 in total (abort-all would have killed 5).', { id: 'calc:13:13rlaew', ref: 'L13 p.11', lvl: 2 }),
  ]);
})();

/* review follow-up: MEDIUM coverage gaps */
(function () {
  const { C, TF, M } = QZ.mk;
  QZ.add([
    M(13, 'prevention', 'Most threads acquire lock1 before lock2, but one rarely used code path acquires lock2 first. Which statements are correct?', ['A circular wait is still possible', 'Lock ordering only prevents deadlock if every path follows the same order', 'The rare path is harmless because most threads use the fixed order', 'The rare path can only cause starvation, never deadlock'], 'ab', 'One path in the opposite order is enough to close a cycle, even if it runs rarely.', { id: 'mcq:13:hw2paw', ref: 'L13 p.8', lvl: 2 }),
    M(13, 'recovery', 'A system recovers from deadlocks by preempting a lock, and its victim selection always picks the cheapest thread, which is usually the same one. Which statements are correct?', ['That thread may starve', 'Preempted work has to be rolled back to a previous state', 'No rollback is needed because only a lock was taken away', 'Victim selection does not matter once a deadlock is detected'], 'ab', 'Resource preemption needs victim selection, rollback and starvation prevention.', { id: 'mcq:13:1idfih5', ref: 'L13 p.11', lvl: 2 }),
  ]);
})();
