/* Lecture 17 extension: ORDER / MATCH / SIM items (practice only) for crash consistency. */
(function () {
  const { O, X, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];

  QZ.add([
    O(17, 'journaling', 'Recall the three steps of journaling an append, in order.', [
      'Journal write: TxB and the new blocks go to the journal',
      'Wait with a write barrier until the journal write has completed',
      'Journal commit: write the commit block TxE',
      'Checkpoint: write the blocks to their final locations',
    ], { id: 'order:17:yq7181', mode: 'recall', distract: ['Write the new blocks to their final locations first', 'Run fsck over the whole disk'], why: 'Write-ahead logging: the journal is complete and committed before the final locations are touched.', ref: 'L17 p.16-18', lvl: 1, lab: true }),
    O(17, 'application', 'Order the system calls of the correct atomic update of /a/file from Foo to Bar.', [
      'creat(/a/log)',
      'write(/a/log, "Foo")',
      'fsync(/a/log)',
      'fsync(/a/)',
      'write(/a/file, "Bar")',
      'fsync(/a/file)',
      'unlink(/a/log)',
    ], { id: 'order:17:1rclo1w', mode: 'order', why: 'The log with the old content and its directory entry must be durable before the file is modified; the log is removed last.', ref: 'L17 p.24', lvl: 2 }),
    O(17, 'application', 'Recall the correct version of the atomic update, including the fsync calls, in order.', [
      'Create the log file /a/log',
      'Write the old content "Foo" to the log',
      'fsync the log file',
      'fsync the directory /a/',
      'Write the new content "Bar" to /a/file',
      'fsync /a/file',
      'Unlink /a/log',
    ], { id: 'order:17:11wpozi', mode: 'recall', distract: ['Truncate /a/file before the log is durable', 'Rename /a/file to /a/log'], why: 'Old content backed up and made durable (file and directory entry), then new content, then the log is removed.', ref: 'L17 p.24', lvl: 3 }),

    X(17, 'partial writes', 'Match each partial write of an append with its consequence.', [
      ['Only the data block Db', 'Nothing refers to it and the bitmap says free: same as no write'],
      ['Only the updated data bitmap', 'Space leak: block marked used but no inode points to it'],
      ['Only the updated inode', 'Inode points to a block marked free: stale data, possible double allocation'],
      ['Updated inode and bitmap, no Db', 'Metadata consistent, but the file reads garbage'],
    ], { id: 'match:17:14sdamv', why: 'Inconsistency arises when inode and bitmap disagree; consistent metadata does not mean correct data.', ref: 'L17 p.6-9', lvl: 2 }),
    X(17, 'fsck repairs', 'Match each inconsistency with what fsck does.', [
      ['An inode with no directory entry (lost file)', 'Creates a temporary file in /lost+found'],
      ['Inode link count differs from the number of directory entries', 'Corrects the link count'],
      ['Data bitmap disagrees with the block pointers of the inodes', 'Makes the bitmap match what the inodes use'],
    ], { id: 'match:17:vxpdwu', why: 'fsck scans the structures and repairs them to some consistent state.', ref: 'L17 p.13-14', lvl: 2 }),
    X(17, 'recovery', 'Match each crash time with the recovery action and result.', [
      ['Before TxE is on disk', 'Discard the journal: file system rolled back'],
      ['After TxE, before the checkpoint finishes', 'Redo from the journal (roll-forward)'],
      ['Application crash with only a single write() in progress', 'Possible mixture such as Fao or For (not atomic)'],
    ], { id: 'match:17:1cni3h7', why: 'The commit block decides between discard and redo; a bare write has no such protection.', ref: 'L17 p.19-22', lvl: 2, lab: true }),
    X(17, 'journaling terms', 'Match each term with its description.', [
      ['Data journaling', 'The journal contains the data block as well as metadata'],
      ['Metadata journaling', 'The data block is not written to the journal'],
      ['Ordered mode (ext3/4)', 'Data is written to disk before the journal commit'],
      ['Journal checksum', 'Lets the commit skip the write barrier'],
      ['Circular log', 'Journal space of finished transactions is reused'],
    ], { id: 'match:17:1bum9cp', why: 'These are the variants and optimizations on the journaling slides.', ref: 'L17 p.17, p.21', lvl: 2, lab: true }),
    X(17, 'fsck vs journaling', 'Match each property with the method.', [
      ['Scans the whole file system after a crash', 'fsck'],
      ['Scans only the journaling area after a crash', 'Journaling'],
      ['Records changes in a separate area before applying them', 'Write-ahead logging'],
    ], { id: 'match:17:1pm5nyo', why: 'fsck is slow and generic; journaling records intent first.', ref: 'L17 p.15-16', lvl: 1 }),
  ]);

  /* ============================== generated: partial writes of an append ============================== */
  QZ.gens.l17_partial = () => {
    const subsets = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    const [i, b, d] = pick(subsets);
    const dbl = i && !b, leak = b && !i, readable = i && d, cons = !dbl && !leak;
    const yn = x => x ? 'yes|y' : 'no|n';
    const w = (x, s) => x ? s + ' written' : s + ' NOT written';
    return {
      kind: 'sim', q: 'A file is extended by one block. Three writes are needed: the new inode I\' (points to the block), the data bitmap B\' (marks the block used), and the data block Db. The system crashes after only some of them reached the disk. Before the append the block was free and the file did not include it.',
      state: { text: `${w(i, 'Inode I\'')}\n${w(b, 'Data bitmap B\'')}\n${w(d, 'Data block Db')}` },
      fields: [
        { label: 'Is the metadata (inode and bitmap) consistent? (yes/no)', ans: yn(cons), kind: 'text' },
        { label: 'Does a read of the new block return the new data? (yes/no)', ans: yn(readable), kind: 'text' },
        { label: 'Can the block later be allocated to another file while this inode still points to it? (yes/no)', ans: yn(dbl), kind: 'text' },
        { label: 'Is the block lost forever (space leak)? (yes/no)', ans: yn(leak), kind: 'text' },
      ],
      steps: `Inode written: ${i ? 'yes' : 'no'}, bitmap written: ${b ? 'yes' : 'no'}, data written: ${d ? 'yes' : 'no'}.\nInode points to block but bitmap says free (I' without B'): ${dbl ? 'yes, so double allocation is possible' : 'no'}.\nBitmap says used but no inode points to it (B' without I'): ${leak ? 'yes, so it is a space leak' : 'no'}.\nMetadata consistent = no double-allocation hazard and no leak: ${cons ? 'yes' : 'no'}.\nThe new data is readable only if the inode points to the block and Db was written: ${readable ? 'yes' : 'no'}.`,
    };
  };
  QZ.GEN_LABEL.l17_partial = 'partial writes of an append';

  /* ============================== generated: journal crash point ============================== */
  QZ.gens.l17_journal = () => {
    const mode = pick(['data', 'metadata']);
    const points = [
      { t: 'in the middle of the journal write (the commit block TxE has not been issued)', c: false },
      { t: 'after the whole journal write completed but before TxE reached the disk', c: false },
      { t: 'after TxE reached the disk but before any checkpoint write', c: true },
      { t: 'after TxE reached the disk and after some checkpoint writes, but not all', c: true },
    ];
    const p = pick(points);
    const blocks = mode === 'data' ? 5 : 4;
    return {
      kind: 'sim', q: 'A file system uses journaling for an append that changes the inode, the data bitmap and one data block. A crash occurs, then the system reboots and recovers.',
      state: { text: `Journaling mode: ${mode === 'data' ? 'data journaling (Db is journaled)' : 'metadata journaling (Db is not journaled)'}\nCrash point: ${p.t}` },
      fields: [
        { label: 'Is the transaction committed? (yes/no)', ans: p.c ? 'yes|y' : 'no|n', kind: 'text' },
        { label: 'Recovery action (discard / redo)', ans: p.c ? 'redo|roll-forward|roll forward|replay' : 'discard|ignore|drop', kind: 'text' },
        { label: 'After recovery, does the file include the appended block? (yes/no)', ans: p.c ? 'yes|y' : 'no|n', kind: 'text' },
        { label: 'Blocks of a complete transaction in the journal (TxB and TxE included)', ans: blocks, kind: 'num' },
      ],
      steps: `Committed means TxE is on disk: ${p.c ? 'yes' : 'no'}.\n${p.c ? 'Committed: recovery redoes (roll-forward) by overwriting the final locations with journal data, so the append is applied, whichever checkpoint writes had happened.' : 'Not committed: recovery discards the transaction, so the file system is rolled back to the state before the append.'}\nTransaction size: TxB + IN' + DB'${mode === 'data' ? ' + Db' : ''} + TxE = ${blocks} blocks.`,
    };
  };
  QZ.GEN_LABEL.l17_journal = 'journal recovery after a crash';

  QZ.add([
    G(17, 'scenarios', 'l17_partial', { id: 'gen:17:hozyyt', ref: 'L17 p.5-11', lvl: 2 }),
    G(17, 'recovery', 'l17_journal', { id: 'gen:17:14q2dcj', ref: 'L17 p.17-20', lvl: 2, lab: true }),
  ]);
})();
