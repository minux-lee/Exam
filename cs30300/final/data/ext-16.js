/* Lecture 16 extension: ORDER / MATCH / SIM items (practice only) for the Fast File System lecture. */
(function () {
  const { O, X, SIM, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ============================== static ORDER / MATCH / SIM ============================== */
  QZ.add([
    O(16, 'ffs idea', 'Order the three steps of the FFS approach to file system design.', [
      'Measure state-of-the-art systems',
      'Identify and understand the fundamental problems',
      'Get an idea and build a better system',
    ], { id: 'order:16:owdea3', mode: 'order', why: 'FFS first measured the original file system, found that it treated the disk like random-access memory, and only then designed disk-aware structures and policies.', ref: 'L16 p.4', lvl: 1 }),
    O(16, 'layout', 'Order the structures inside one block group of FFS, from the first block of the group to the last.', [
      'Super block (S)',
      'Inode bitmap (IB)',
      'Data bitmap (DB)',
      'Inodes',
      'Data blocks',
    ], { id: 'order:16:1fn4tk7', mode: 'order', why: 'Each block group holds S, IB, DB, the inode area and the data blocks, so everything needed is in one group.', ref: 'L16 p.17', lvl: 1, lab: true }),
    O(16, 'aging', 'Recall how aging of a linked freelist makes sequential reads slow.', [
      'Files are created and deleted over time',
      'The freelist order no longer matches the physical order of blocks',
      'New files receive blocks scattered over the disk',
      'Reading a file sequentially needs a seek between its blocks',
      'Only a small fraction of the disk bandwidth is delivered',
    ], { id: 'order:16:1vm2iqq', mode: 'recall', distract: ['The inode list is moved to the end of the disk', 'The bitmap grows larger than memory'], why: 'The freelist hands out blocks in whatever order they were freed, so consecutive blocks of a file are far apart and each costs a seek (17.5% of bandwidth when new, 3% after a few weeks).', ref: 'L16 p.3, p.12', lvl: 2 }),

    X(16, 'problem to fix', 'Match each problem of the original Unix file system with the FFS technique that addresses it.', [
      ['Blocks too small (512 B), low bandwidth', 'Bigger blocks (4 KB or more)'],
      ['Big blocks waste space for small files', 'Fragments'],
      ['Unorganized freelist becomes fragmented', 'Bitmap of free blocks'],
      ['Inodes far from data, poor locality', 'Cylinder (block) groups and allocation policies'],
      ['Loss of the single super block', 'Replicated super blocks'],
    ], { id: 'match:16:193z60i', why: 'Each FFS feature answers one weakness of the original design.', ref: 'L16 p.3, p.7, p.13, p.17-19', lvl: 1 }),
    X(16, 'symptoms', 'Match each problem of the original Unix file system with its symptom.', [
      ['Blocks too small', 'File index too large, more indirect blocks and low transfer rate'],
      ['Unorganized freelist', 'Consecutive file blocks are not close, so even sequential access seeks'],
      ['Poor locality', 'Poor enumeration performance, e.g. ls and grep foo *.c'],
    ], { id: 'match:16:1315ipp', why: 'These are the three symptoms listed under Why So Slow.', ref: 'L16 p.3', lvl: 1 }),
    X(16, 'bandwidth numbers', 'Match each situation with the share of the maximum disk bandwidth reached.', [
      ['Original FS with 512 B blocks (block size measurement)', '2%'],
      ['New file system with a linked freelist', '17.5%'],
      ['Same file system a few weeks old', '3%'],
      ['FFS (summary)', '14% to 47%'],
    ], { id: 'match:16:aht7f', why: 'Numbers from the Problem 1, Problem 2 and Summary slides.', ref: 'L16 p.6, p.12, p.19', lvl: 2 }),
    X(16, 'allocation policy', 'Match each object with where FFS tries to place it.', [
      ['A new directory (its inode and block)', 'In a group with few allocated directories and many free inodes'],
      ['A file in a directory', 'In the cylinder group of that directory'],
      ['The data blocks of a file', 'In the same group as the file\'s inode'],
      ['The data blocks of a large file', 'In chunks spread over several cylinder groups'],
    ], { id: 'match:16:c6y7jz', why: 'Directories are balanced across groups; related things are kept together.', ref: 'L16 p.18', lvl: 1 }),

    SIM(16, 'fragments', 'FFS uses 4096 B blocks and 1024 B fragments. Two files share the tail block as in the lecture example. File A (blue) is 5 KB and file B (red) is 2 KB; the tail block holds the fragments B A B and one free fragment. A grows by 1 KB, twice.', {
      text: 'Start: A = 5 KB (one full block + 1 fragment), B = 2 KB (2 fragments)\nTail block: [ B | A | B | free ]\nAppend 1 KB to A; then append 1 KB to A again.',
    }, [
      { label: 'Size of A after the first append, in KB', ans: 6, kind: 'num' },
      { label: 'Fragments of A in the shared tail block after the first append', ans: 2, kind: 'num' },
      { label: 'Size of A after the second append, in KB', ans: 7, kind: 'num' },
    ], { id: 'sim:16:9x22kj', steps: 'First append: A = 6 KB. The free fragment of the shared block is taken: [B|A|B|A], so A has 2 fragments there (lecture p.9).\nSecond append: A = 7 KB. The shared block is full, so the third fragment of A goes into a new block: [B|A|B|A] + [A|free|free|free] (lecture p.10).', ref: 'L16 p.8-10', lvl: 2 }),
  ]);

  /* ============================== generated: fragments ============================== */
  QZ.gens.l16_frag = () => {
    const B = pick([4096, 8192]);
    const F = pick(B === 4096 ? [512, 1024, 2048] : [1024, 2048, 4096]);
    const full = R(1, 3);
    let r;
    do { r = R(1, B - 1); } while (r % F === 0);
    const size = full * B + r, frags = Math.ceil(r / F), waste = frags * F - r, wasteNo = B - r;
    return {
      kind: 'sim', q: 'FFS stores the tail of a file (the part that does not fill a whole block) in fragments of the given size.',
      state: { text: `Block size = ${B} B, fragment size = ${F} B\nFile size = ${size} bytes` },
      fields: [
        { label: 'Number of full blocks', ans: full, kind: 'num' },
        { label: 'Number of fragments in the tail', ans: frags, kind: 'num' },
        { label: 'Bytes wasted inside the allocated fragments', ans: waste, kind: 'num', unit: 'B' },
        { label: 'Bytes the tail would waste if it used a whole block instead', ans: wasteNo, kind: 'num', unit: 'B' },
      ],
      steps: `${size} = ${full} x ${B} + ${r}\nTail ${r} B needs ceil(${r} / ${F}) = ${frags} fragments = ${frags * F} B, wasting ${frags * F} - ${r} = ${waste} B.\nIn a whole block the tail would waste ${B} - ${r} = ${wasteNo} B.`,
    };
  };
  QZ.GEN_LABEL.l16_frag = 'fragments of a file tail';

  /* ============================== generated: bitmap size ============================== */
  QZ.gens.l16_bitmap = () => {
    const gb = pick([2, 4, 8, 16, 32]), bk = pick([4, 8]);
    const blocks = gb * 1024 * 1024 / bk;
    const bytes = blocks / 8, kb = bytes / 1024, bmBlocks = bytes / (bk * 1024);
    return {
      kind: 'sim', q: 'FFS keeps one bit per block in a free-block bitmap. All sizes are powers of two.',
      state: { text: `Disk size = ${gb} GB, block size = ${bk} KB (1 GB = 1024 x 1024 KB)` },
      fields: [
        { label: 'Number of blocks (bits in the bitmap)', ans: blocks, kind: 'num' },
        { label: 'Size of the bitmap in KB', ans: kb, kind: 'num', unit: 'KB' },
        { label: 'Number of disk blocks needed to hold the bitmap', ans: bmBlocks, kind: 'num' },
      ],
      steps: `Blocks = ${gb} GB / ${bk} KB = ${gb * 1024 * 1024} KB / ${bk} KB = ${blocks}.\nBitmap = ${blocks} bits / 8 = ${bytes} B = ${kb} KB.\nBlocks for the bitmap = ${kb} KB / ${bk} KB = ${bmBlocks}. This small size is why FFS can keep the bitmap in memory.`,
    };
  };
  QZ.GEN_LABEL.l16_bitmap = 'free-block bitmap size';

  /* ============================== generated: directory placement ============================== */
  QZ.gens.l16_group = () => {
    const n = R(4, 6), win = R(0, n - 1);
    const dirs = [], free = [];
    const base = R(3, 6);
    for (let i = 0; i < n; i++) { dirs.push(i === win ? base : base + R(1, 5)); }
    const top = R(40, 90);
    for (let i = 0; i < n; i++) free.push(i === win ? top : top - R(2, 35));
    const rows = dirs.map((d, i) => [`Group ${i}`, d, free[i]]);
    const other = pick(Array.from({ length: n }, (_, i) => i).filter(i => i !== win));
    return {
      kind: 'sim', q: 'FFS balances directories across groups: a new directory goes to the group with the fewest allocated directories (in this table that group also has the most free inodes). Files go to the group of their directory.',
      state: { text: 'The new directory /proj is created. Later the file /proj/a.c is created and written.', table: { head: ['Group', 'Allocated directories', 'Free inodes'], rows } },
      fields: [
        { label: 'Group chosen for the new directory /proj', ans: win, kind: 'num' },
        { label: 'Group of the inode of /proj/a.c', ans: win, kind: 'num' },
        { label: 'Group for the data blocks of /proj/a.c (a small file)', ans: win, kind: 'num' },
        { label: `Is group ${other} a candidate for /proj/a.c? (yes/no)`, ans: 'no|n', kind: 'text' },
      ],
      steps: `Fewest allocated directories: group ${win} (${dirs[win]}), and it has the most free inodes (${free[win]}), so /proj goes there.\nA file is placed in the group of its directory: inode in group ${win}.\nIts data blocks go to the same group as its inode: group ${win}.\nGroup ${other} is a different group, so it is not used for /proj/a.c.`,
    };
  };
  QZ.GEN_LABEL.l16_group = 'FFS directory placement';

  QZ.add([
    G(16, 'fragments', 'l16_frag', { id: 'gen:16:sxkh13', ref: 'L16 p.7-8', lvl: 2 }),
    G(16, 'bitmap', 'l16_bitmap', { id: 'gen:16:1209pck', ref: 'L16 p.13', lvl: 1, lab: true }),
    G(16, 'policy', 'l16_group', { id: 'gen:16:ve0nl0', ref: 'L16 p.18', lvl: 1 }),
  ]);
})();
