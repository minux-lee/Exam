/* Lecture 15 extension: ORDER / MATCH / SIM items (practice only) for the file system lecture. */
(function () {
  const { O, X, SIM, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ============================== static ORDER / MATCH / SIM ============================== */
  QZ.add([
    O(15, 'layers', 'Order the layers a file request passes through, from the application down to the device.', [
      'User-level software and library',
      'POSIX API (open, read, write)',
      'VFS',
      'A concrete file system such as ext4',
      'Generic block layer',
      'Device driver for the specific protocol (e.g. SCSI, SATA)',
      'HDD or SSD',
    ], { id: 'order:15:o70zcl', mode: 'order', why: 'The POSIX API enters VFS, which dispatches to a file system; that file system issues generic block reads/writes, and the block layer talks to the driver through a protocol-specific interface.', ref: 'L15 p.3', lvl: 1 }),
    O(15, 'pathname', 'Recall the steps of translating the pathname in open("/home/tom/foo.txt").', [
      'Open the directory "/", whose location is well known',
      'Search "/" for the entry "home" to get its location',
      'Open "home" and search it for "tom"',
      'Open "tom" and search it for "foo.txt"',
      'Open the file "foo.txt"',
    ], { id: 'order:15:1bhghv8', mode: 'recall', distract: ['Look up the whole pathname in a table in the superblock', 'Read all data blocks of foo.txt', 'Allocate a new inode in the inode bitmap'], why: 'The walk goes one component at a time from the root, checking permissions at each step.', ref: 'L15 p.13', lvl: 1, lab: true }),
    O(15, 'access path', 'Nothing is cached. Recall, in order, the on-disk reads performed by open("/foo/bar") in VSFS.', [
      'Read the root inode',
      'Read the root directory data',
      'Read the inode of foo',
      'Read the directory data of foo',
      'Read the inode of bar',
    ], { id: 'order:15:xh62vl', mode: 'recall', distract: ['Read the data bitmap', 'Read the first data block of bar', 'Read the inode bitmap'], why: 'Each directory needs its inode (to find its data) and then its data (to find the next inode number). open stops after bar\'s inode; no bitmap is needed because nothing is allocated.', ref: 'L15 p.40', lvl: 2, lab: true }),
    O(15, 'access path', 'A write() adds a new data block to /foo/bar (already open). Recall the disk I/Os in the order of the lecture\'s VSFS timeline.', [
      'Read the inode of bar',
      'Read the data bitmap',
      'Write the data bitmap',
      'Write the new data block of bar',
      'Write the inode of bar',
    ], { id: 'order:15:1a3yj6e', mode: 'recall', distract: ['Write the inode bitmap', 'Write the data block of directory foo', 'Write the root inode'], why: 'Five I/Os: consult the inode, allocate a block in the data bitmap, write the data, and record the new pointer and size in the inode.', ref: 'L15 p.42', lvl: 2, lab: true }),
    O(15, 'access path', 'Order the I/Os of create("/foo/bar") as shown in the lecture\'s VSFS timeline (foo\'s data block has room for the new entry).', [
      'Read the root inode, then the root data',
      'Read the inode of foo, then the data of foo',
      'Read the inode bitmap',
      'Write the inode bitmap (new inode allocated)',
      'Write the data of foo (add the entry for bar)',
      'Read the inode of bar',
      'Write the inode of bar (initialize it)',
      'Write the inode of foo',
    ], { id: 'order:15:w05da3', mode: 'order', why: 'Path walk and name check, inode allocation, directory entry, initialization of the new inode, then the parent directory\'s metadata. Ten I/Os in total.', ref: 'L15 p.42', lvl: 3, lab: true }),
    O(15, 'access path', 'Order what happens on a read() whose block is not in the cache.', [
      'The process calls read()',
      'The OS checks whether the block is in the cache and misses',
      'The block is read from disk',
      'The block is kept in the cache',
      'The data is returned to the process',
    ], { id: 'order:15:ouu0mb', mode: 'order', why: 'On a hit the call would return right after the cache check; on a miss the block is fetched, cached and returned.', ref: 'L15 p.39', lvl: 1, lab: true }),
    O(15, 'persistence', 'A program makes a new file durable. Order the events for open, write, fsync, close.', [
      'open() creates the file and returns a file descriptor',
      'write() buffers the data in the page cache and returns',
      'fsync() sends the dirty data and metadata to the disk',
      'The disk flushes its write cache to the media',
      'close() releases the file descriptor',
    ], { id: 'order:15:15s4y4n', mode: 'order', why: 'write() alone leaves the data in memory. fsync() forces it out of the page cache and also out of the disk\'s own write cache.', ref: 'L15 p.17', lvl: 1, lab: true }),

    X(15, 'file API', 'Match each file system call with what it does.', [
      ['lseek', 'Changes the current offset of an open file'],
      ['fsync', 'Forces buffered changes of a file to persistent media'],
      ['unlink', 'Removes a name, lowering the link count'],
      ['link', 'Adds another name for the same inode'],
      ['stat', 'Returns the attributes (metadata) of a file'],
      ['mount', 'Attaches a file system to the directory tree'],
    ], { id: 'match:15:29kprr', why: 'link/unlink manage names, stat reads inode information, mount makes a file system visible, fsync provides durability.', ref: 'L15 p.12', lvl: 1 }),
    X(15, 'VSFS layout', 'In the 32-block VSFS example, match each block range with its content.', [
      ['Block 0', 'Superblock'],
      ['Block 1', 'Inode bitmap'],
      ['Block 2', 'Data bitmap'],
      ['Blocks 3 to 7', 'Inode table'],
      ['Blocks 8 to 31', 'Data region'],
    ], { id: 'match:15:xqpg3r', why: 'Layout: superblock, inode bitmap, data bitmap, five inode blocks, then 24 data blocks.', ref: 'L15 p.25-28', lvl: 1, lab: true }),
    X(15, 'design issues', 'Match each question a file system must answer with the structure or mechanism that answers it in VSFS.', [
      ['How is a file name turned into metadata?', 'Directories mapping names to inode numbers'],
      ['How is a file offset turned into a data block?', 'Block pointers in the inode (direct and indirect)'],
      ['Which data blocks are free to allocate?', 'Data bitmap'],
      ['Which inodes are free to allocate?', 'Inode bitmap'],
      ['What are the block size and the number of inodes of this file system?', 'Superblock'],
    ], { id: 'match:15:674zdj', why: 'File system design = pathname to metadata, (metadata, offset) to block, plus free space management and global parameters.', ref: 'L15 p.11, p.27-35', lvl: 2, lab: true }),
    X(15, 'allocation metadata', 'Match each allocation method with its per-file metadata.', [
      ['Contiguous', 'Starting block number and length'],
      ['Linked', 'Starting block number only; each block holds the next pointer'],
      ['FAT', 'Starting block number plus a table of next-block links shared by all files'],
      ['Indexed', 'A flat array of block pointers'],
      ['Multi-level indexed', 'A few direct pointers plus indirect pointers'],
      ['Extent-based', 'A tree whose leaves give a starting block and a region size'],
    ], { id: 'match:15:1yy3leh', why: 'The methods differ mainly in where the file-offset-to-block information is kept.', ref: 'L15 p.30-36', lvl: 1 }),
    X(15, 'allocation trade-offs', 'Match each allocation method with its characteristic weakness or cost.', [
      ['Contiguous', 'Horrible external fragmentation, needing periodic compaction'],
      ['Linked', 'Poor random access; space in every block goes to a fragile pointer'],
      ['FAT', 'Scalability concern: a table covering the whole volume to keep cached'],
      ['Indexed', 'Space wasted on unneeded pointers, since most files are small'],
      ['Multi-level indexed', 'Extra disk reads for indirect blocks'],
    ], { id: 'match:15:1xbia08', why: 'Each design fixes a weakness of the previous one but introduces its own cost.', ref: 'L15 p.30-35', lvl: 2 }),
    X(15, 'directory organization', 'Match each directory organization or format feature with its consequence.', [
      ['Linear list (table)', 'An entry is found by scanning one by one'],
      ['Tree', 'Sorted entries: shorter average search and easy sorted listing'],
      ['Hash table', 'Fast, but must scale as the number of files grows'],
      ['Name length field in a VSFS entry', 'Supports names of variable size'],
    ], { id: 'match:15:3oobet', why: 'VSFS uses a simple linear list similar to ext2; trees and hash tables speed up lookup in large directories.', ref: 'L15 p.37-38', lvl: 1, lab: true }),
    X(15, 'semantics', 'Match each sharing situation with the semantics that guarantees it.', [
      ['A write is seen at once by other processes that already have the file open', 'Unix semantics'],
      ['A write is seen only by sessions that begin after the writer closes the file', 'AFS session semantics'],
      ['Once the creator declares the file shared, nobody can change its contents', 'Immutable-shared-files semantics'],
    ], { id: 'match:15:1nzs4ya', why: 'They differ in when (or whether) an update becomes visible to others.', ref: 'L15 p.20', lvl: 1 }),
    X(15, 'I/O methods', 'Match each way of reading a file with the data movement after the disk-to-kernel transfer.', [
      ['read() system call', 'One memcpy: kernel buffer to user buffer'],
      ['fgets() of the C library', 'Two memcpys: kernel to library buffer, then to user buffer'],
      ['mmap()', 'No memcpy: the kernel page is mapped into the user address space'],
    ], { id: 'match:15:dt22jv', why: 'Each extra buffering layer adds a copy; mapping avoids copying altogether.', ref: 'L15 p.19', lvl: 1, lab: true }),
    X(15, 'create reasons', 'Match each I/O of create("/foo/bar") with its purpose.', [
      ['Read the data of foo', 'Check the directory entries along the path, including whether the name bar already exists'],
      ['Write the inode bitmap', 'Mark the new inode as in use'],
      ['Write the data of foo', 'Add the entry that maps bar to its inode number'],
      ['Write the inode of bar', 'Initialize the metadata of the new file'],
      ['Write the inode of foo', 'Update the metadata of the parent directory'],
    ], { id: 'match:15:vyxtf', why: 'create allocates an inode, links its name into the parent directory and updates both inodes.', ref: 'L15 p.42', lvl: 2, lab: true }),

    SIM(15, 'indexed allocation', 'A file uses indexed allocation: its directory entry points to an index block. The i-th entry (starting at 0) of the index block is the disk block holding logical block i; -1 means unused. Nothing is cached.', {
      text: 'File "log": index block = 24 (this index block has 8 pointer slots)\nContents of block 24, in order: [7, 30, 2, 15, 11, -1, -1, -1]',
    }, [
      { label: 'Disk block holding logical block 3', ans: 15, kind: 'num' },
      { label: 'Number of data blocks the file currently has', ans: 5, kind: 'num' },
      { label: 'Maximum number of data blocks with this one index block', ans: 8, kind: 'num' },
      { label: 'Disk reads needed to read logical block 4 (the location of the index block is known)', ans: 2, kind: 'num' },
    ], { id: 'sim:15:hjbfb2', steps: 'Entries: 0->7, 1->30, 2->2, 3->15, 4->11, then unused.\nLogical block 3 is in disk block 15.\nFive entries are in use, so 5 data blocks; the block has 8 slots, so at most 8.\nReading logical block 4: read index block 24, then data block 11 = 2 reads.', ref: 'L15 p.33', lvl: 1 }),
    SIM(15, 'page cache', 'The cache starts empty and is large enough that nothing is evicted. A process issues read() requests for single file blocks in this order. Count what happens.', {
      text: 'Block requests: 4, 9, 4, 4, 2, 9, 7, 2',
    }, [
      { label: 'Reads that must go to disk', ans: 4, kind: 'num' },
      { label: 'Reads served from the cache', ans: 4, kind: 'num' },
      { label: 'Blocks held in the cache at the end', ans: 4, kind: 'num' },
    ], { id: 'sim:15:38j87p', steps: '4 miss {4}\n9 miss {4,9}\n4 hit {4,9}\n4 hit {4,9}\n2 miss {4,9,2}\n9 hit {4,9,2}\n7 miss {4,9,2,7}\n2 hit {4,9,2,7}\n4 disk reads, 4 hits, 4 cached blocks: every block read from disk is kept in the cache.', ref: 'L15 p.39', lvl: 1, lab: true }),
  ]);

  /* ============================== generated: inode location ============================== */
  QZ.gens.l15_inodeLoc = () => {
    const size = pick([128, 256]), per = 4096 / size, start = R(3, 7), m = R(4, 8);
    let n; do { n = R(per + 1, m * per - 1); } while (n % per === 0);
    const blk = start + Math.floor(n / per), off = (n % per) * size;
    return {
      kind: 'sim', q: 'Inodes are numbered from 0 and stored consecutively in the inode table. Find where the requested inode lives and the file limit.',
      state: { text: `Block size = 4096 B\nInode size = ${size} B\nInode table: ${m} blocks, starting at disk block ${start}\nRequested: inode ${n}` },
      fields: [
        { label: 'Disk block number containing the inode', ans: blk, kind: 'num' },
        { label: 'Byte offset of the inode inside that block', ans: off, kind: 'num' },
        { label: 'Maximum number of files (inodes)', ans: m * per, kind: 'num' },
      ],
      steps: `Inodes per block = 4096 / ${size} = ${per}\nBlock = ${start} + floor(${n} / ${per}) = ${start} + ${Math.floor(n / per)} = ${blk}\nOffset = (${n} mod ${per}) x ${size} = ${n % per} x ${size} = ${off}\nTotal inodes = ${m} x ${per} = ${m * per}`,
    };
  };
  QZ.GEN_LABEL.l15_inodeLoc = 'inode location';

  /* ============================== generated: maximum file size ============================== */
  QZ.gens.l15_maxFile = () => {
    const kb = pick([1, 2, 4, 8]), ptr = pick([4, 8]), d = pick([8, 10, 12, 15]), k = pick([1, 2]);
    const p = kb * 1024 / ptr, blocks = d + k * p;
    return {
      kind: 'sim', q: 'An inode has direct pointers and single indirect pointers only. Compute the limits.',
      state: { text: `Block size = ${kb} KB\nDisk address (pointer) size = ${ptr} B\nDirect pointers = ${d}\nSingle indirect pointers = ${k}` },
      fields: [
        { label: 'Pointers in one indirect block', ans: p, kind: 'num' },
        { label: 'Maximum number of data blocks per file', ans: blocks, kind: 'num' },
        { label: 'Maximum file size in KB', ans: blocks * kb, kind: 'num', unit: 'KB' },
      ],
      steps: `Pointers per block = ${kb * 1024} / ${ptr} = ${p}\nData blocks = ${d} + ${k} x ${p} = ${blocks}\nMax size = ${blocks} x ${kb} KB = ${blocks * kb} KB (indirect blocks themselves hold no file data)`,
    };
  };
  QZ.GEN_LABEL.l15_maxFile = 'maximum file size';

  /* ============================== generated: which pointer level ============================== */
  QZ.gens.l15_level = () => {
    const kb = pick([1, 4]), B = kb * 1024, p = B / 4, d = 12;
    const lv = R(0, 2);
    const idx = lv === 0 ? R(1, d - 1) : lv === 1 ? R(d, d + p - 1) : R(d + p, d + p + 3000);
    const off = idx * B + R(1, B - 1);
    const name = ['direct', 'single', 'double'][lv];
    const alt = ['direct|direct pointer', 'single|single indirect|indirect|single indirect pointer', 'double|double indirect|double indirect pointer'][lv];
    return {
      kind: 'sim', q: 'A process reads one byte at the given file offset. The inode is already in memory; no pointer or data block is cached.',
      state: { text: `Block size = ${kb} KB (${B} B), disk address = 4 B\nInode: ${d} direct pointers, 1 single indirect, 1 double indirect\nByte offset (0-based) = ${off}` },
      fields: [
        { label: 'Logical block index of that byte (0-based)', ans: idx, kind: 'num' },
        { label: 'Pointer type that reaches it (direct / single / double)', ans: alt, kind: 'text' },
        { label: 'Number of disk reads', ans: lv + 1, kind: 'num' },
      ],
      steps: `Index = floor(${off} / ${B}) = ${idx}\nDirect covers 0..${d - 1}; single indirect covers ${d}..${d + p - 1} (${p} pointers); double indirect starts at ${d + p}.\nSo it is reached through: ${name}.\nReads = ${lv === 0 ? 'data block' : lv === 1 ? 'indirect block, data block' : 'outer indirect block, inner indirect block, data block'} = ${lv + 1}`,
    };
  };
  QZ.GEN_LABEL.l15_level = 'direct / indirect lookup';

  /* ============================== generated: FAT chains ============================== */
  QZ.gens.l15_fat = () => {
    const all = []; for (let b = 16; b <= 31; b++) all.push(b);
    const pool = shuffle(all), lens = [R(3, 5), R(3, 5), R(2, 4)], files = [];
    let at = 0; lens.forEach(l => { files.push(pool.slice(at, at + l)); at += l; });
    const fat = {}; all.forEach(b => { fat[b] = 0; });
    files.forEach(f => f.forEach((b, i) => { fat[b] = i + 1 < f.length ? f[i + 1] : -1; }));
    const names = ['A', 'B', 'C'], order = shuffle([0, 1, 2]), x = order[0], y = order[1];
    const k = R(1, files[y].length - 1), free = 16 - at;
    const rows = []; for (let i = 0; i < 8; i++) rows.push([16 + i, String(fat[16 + i]), 24 + i, String(fat[24 + i])]);
    const f = files[x];
    return {
      kind: 'sim', q: 'Read the File Allocation Table. An entry gives the next block of the file; -1 marks the last block of a file; 0 marks a free block. Only blocks 16 to 31 exist as data blocks here.',
      state: { text: `Start blocks: A = ${files[0][0]}, B = ${files[1][0]}, C = ${files[2][0]}`, table: { head: ['Block', 'FAT entry', 'Block', 'FAT entry'], rows } },
      fields: [
        { label: `All blocks of file ${names[x]} in order (comma separated)`, ans: [f.join(','), f.join('>'), f.join('→')].join('|'), kind: 'text' },
        { label: `Disk block holding logical block ${k} of file ${names[y]} (first block = logical block 0)`, ans: files[y][k], kind: 'num' },
        { label: 'Number of free blocks among 16 to 31', ans: free, kind: 'num' },
      ],
      steps: files.map((c, i) => `File ${names[i]}: ${c.join(' -> ')} -> end`).join('\n') + `\nLogical block ${k} of ${names[y]} is the entry reached after ${k} link(s): ${files[y][k]}.\nBlocks in use = ${lens.join(' + ')} = ${at}, free = 16 - ${at} = ${free}.`,
    };
  };
  QZ.GEN_LABEL.l15_fat = 'FAT chain';

  /* ============================== generated: extent translation ============================== */
  QZ.gens.l15_extent = () => {
    const sizes = [R(3, 9) * 10, R(3, 9) * 10, R(3, 9) * 10];
    const bases = shuffle([1000, 3000, 5000, 7000, 9000]).slice(0, 3).map(b => b + R(1, 90) * 10);
    const ext = []; let log = 0; sizes.forEach((s, i) => { ext.push({ log, phys: bases[i], s }); log += s; });
    const two = shuffle([0, 1, 2]).slice(0, 2);
    const qs = two.map(i => ext[i].log + R(1, ext[i].s - 1));
    const tr = l => { const e = ext.find(e => l >= e.log && l < e.log + e.s); return { e, p: e.phys + (l - e.log) }; };
    return {
      kind: 'sim', q: 'A file is described by extents. Translate logical blocks to physical blocks.',
      state: { table: { head: ['Logical start', 'Physical start', 'Size (blocks)'], rows: ext.map(e => [e.log, e.phys, e.s]) } },
      fields: [
        { label: `Physical block of logical block ${qs[0]}`, ans: tr(qs[0]).p, kind: 'num' },
        { label: `Physical block of logical block ${qs[1]}`, ans: tr(qs[1]).p, kind: 'num' },
        { label: 'Block pointers a flat per-block index would need for the same file', ans: log, kind: 'num' },
      ],
      steps: qs.map(l => { const t = tr(l); return `logical ${l}: in extent starting at ${t.e.log}; physical = ${t.e.phys} + (${l} - ${t.e.log}) = ${t.p}`; }).join('\n') + `\nPer-block index: ${sizes.join(' + ')} = ${log} pointers, versus 3 extent records.`,
    };
  };
  QZ.GEN_LABEL.l15_extent = 'extent translation';

  /* ============================== generated: hard and symbolic links ============================== */
  QZ.gens.l15_links = () => {
    for (;;) {
      const hard = new Set(['a']), sym = {}, allHard = ['a'], cmds = ['echo hello > a'], log = ['create a: link count 1'];
      let count = 1, hn = 0, sn = 0, rmHard = 0;
      const newHard = ['b', 'c', 'd', 'e', 'f'], newSym = ['s', 't', 'u', 'v', 'w'];
      for (let i = 0; i < 5; i++) {
        const live = [...hard], liveSym = Object.keys(sym);
        const choices = [];
        if (live.length) choices.push('ln', 'ln', 'lns', 'lns', 'rm', 'rm');
        if (liveSym.length) choices.push('rms');
        if (!choices.length) break;
        const c = pick(choices);
        if (c === 'ln') { const src = pick(live), n = newHard[hn++]; hard.add(n); allHard.push(n); count++; cmds.push(`ln ${src} ${n}`); log.push(`ln ${src} ${n}: same inode, link count ${count}`); }
        else if (c === 'lns') { const src = pick(live), n = newSym[sn++]; sym[n] = src; cmds.push(`ln -s ${src} ${n}`); log.push(`ln -s ${src} ${n}: new symlink inode holding path "${src}", link count of the file stays ${count}`); }
        else if (c === 'rm') { const t = pick(live); hard.delete(t); count--; rmHard++; cmds.push(`rm ${t}`); log.push(`rm ${t}: link count ${count}${count === 0 ? ' (inode removed)' : ''}`); }
        else { const t = pick(liveSym); delete sym[t]; cmds.push(`rm ${t}`); log.push(`rm ${t}: only the symlink is removed, link count stays ${count}`); }
      }
      const syms = Object.keys(sym);
      if (!syms.length || !rmHard || allHard.length < 2) continue;
      const s = pick(syms), h = pick(allHard);
      const sOk = hard.has(sym[s]), hOk = hard.has(h);
      const inodes = (count > 0 ? 1 : 0) + syms.length;
      const yn = v => v ? 'yes|y|succeeds' : 'no|n|fails';
      return {
        kind: 'sim', q: 'The commands run in order in an empty directory, all on one file system. Answer about the final state.',
        state: { code: cmds.join('\n') },
        fields: [
          { label: 'Final hard link count of the inode first created for a', ans: count, kind: 'num' },
          { label: `Does \`cat ${s}\` succeed? (yes / no)`, ans: yn(sOk), kind: 'text' },
          { label: `Does \`cat ${h}\` succeed? (yes / no)`, ans: yn(hOk), kind: 'text' },
          { label: 'Inodes still in use for the files these commands created (the directory itself not counted)', ans: inodes, kind: 'num' },
        ],
        steps: log.join('\n') + `\n${s} points to path "${sym[s]}", which ${sOk ? 'still exists' : 'no longer exists (dangling)'}.\n${h} ${hOk ? 'is still a name of the inode' : 'was removed'}.\nInodes in use = ${count > 0 ? 1 : 0} (file) + ${syms.length} (symlinks) = ${inodes}`,
      };
    }
  };
  QZ.GEN_LABEL.l15_links = 'hard and symbolic links';

  /* ============================== generated: open and read I/O counts ============================== */
  const NAMES = ['usr', 'home', 'var', 'lib', 'doc', 'src', 'tmp', 'data', 'work', 'pics'];
  QZ.gens.l15_readIO = () => {
    const k = R(1, 4), n = R(2, 6);
    const dirs = shuffle(NAMES).slice(0, k - 1), path = '/' + dirs.concat('f.txt').join('/');
    const open = 2 * k + 1, total = open + 3 * n;
    return {
      kind: 'sim', q: 'Count disk I/Os with the VSFS read timeline of the lecture.',
      state: { text: `open("${path}") for reading, then ${n} read() calls, each reading the next data block.\nNothing is cached; count every I/O in the lecture timeline (inode accesses repeat on each call).\nEvery directory fits in one data block.` },
      fields: [
        { label: 'I/Os performed by open()', ans: open, kind: 'num' },
        { label: 'Total disk reads (open + all read calls)', ans: open + 2 * n, kind: 'num' },
        { label: 'Total disk I/Os', ans: total, kind: 'num' },
      ],
      steps: `open: ${k} director${k === 1 ? 'y' : 'ies'} (root included) x (inode R + data R) = ${2 * k}, plus the file inode R = ${open}\n` + Array.from({ length: n }, (_, i) => `read #${i + 1}: inode R, data R, inode W -> running total ${open + 3 * (i + 1)}`).join('\n') + `\nDisk reads = ${open} + 2 x ${n} = ${open + 2 * n}; writes = ${n} (one inode write per read()). Total = ${open} + 3 x ${n} = ${total}`,
    };
  };
  QZ.GEN_LABEL.l15_readIO = 'open and read I/O count';

  /* ============================== generated: create and write I/O counts ============================== */
  QZ.gens.l15_createIO = () => {
    const k = R(1, 4), n = R(2, 6);
    const dirs = shuffle(NAMES).slice(0, k - 1), path = '/' + dirs.concat('new.txt').join('/');
    const create = 2 * k + 6, reads = 2 * k + 2 + 2 * n, writes = 4 + 3 * n;
    return {
      kind: 'sim', q: 'Count disk I/Os with the VSFS create and write timeline of the lecture.',
      state: { text: `create("${path}"), then ${n} write() calls, each adding one new data block.\nNothing is cached; count every I/O in the lecture timeline.\nEvery directory fits in one data block, and the parent directory has room for the new entry.` },
      fields: [
        { label: 'I/Os performed by create()', ans: create, kind: 'num' },
        { label: 'Total disk reads (create + writes)', ans: reads, kind: 'num' },
        { label: 'Total disk writes (create + writes)', ans: writes, kind: 'num' },
      ],
      steps: `Path walk: ${k} director${k === 1 ? 'y' : 'ies'} x 2 reads = ${2 * k}\nThen inode bitmap R, W; parent data W; new inode R, W; parent inode W (2 reads, 4 writes)\ncreate = ${create}\n` + Array.from({ length: n }, (_, i) => `write #${i + 1}: inode R, data bitmap R, data bitmap W, data W, inode W -> reads ${2 * k + 2 + 2 * (i + 1)}, writes ${4 + 3 * (i + 1)}`).join('\n') + `\nTotal I/Os = ${reads} + ${writes} = ${reads + writes}`,
    };
  };
  QZ.GEN_LABEL.l15_createIO = 'create and write I/O count';

  /* ============================== generated: path lookup ============================== */
  QZ.gens.l15_path = () => {
    const k = R(2, 4);
    const nm = shuffle(NAMES), dirs = nm.slice(0, k - 1), file = pick(['a.out', 'notes.txt', 'sky.jpg']);
    const nums = shuffle(Array.from({ length: 80 }, (_, i) => i * 11 + 13)).slice(0, 20);
    let u = 0; const next = () => nums[u++];
    const chain = [2].concat(dirs.map(() => next())), target = next();
    const rows = [];
    for (let i = 0; i < k; i++) {
      const entries = [[i < k - 1 ? dirs[i] : file, i < k - 1 ? chain[i + 1] : target], [nm[k + i], next()]];
      rows.push([`inode ${chain[i]}`, shuffle(entries).map(e => `${e[0]} : ${e[1]}`).join(',  ')]);
    }
    const decoy = next();
    rows.push([`inode ${decoy}`, `${file} : ${next()},  ${nm[9]} : ${next()}`]);
    rows[0][1] += `,  ${nm[8]} : ${decoy}`;
    const path = '/' + dirs.concat(file).join('/');
    const seq = chain.concat(target);
    return {
      kind: 'sim', q: 'Resolve the pathname using the directory contents below (name : inode number). The root directory has inode number 2. Nothing is cached and each directory fits in one data block.',
      state: { text: `open("${path}")`, table: { head: ['Directory', 'Entries (name : inode number)'], rows: shuffle(rows) } },
      fields: [
        { label: `Inode number of ${path}`, ans: target, kind: 'num' },
        { label: 'Inode numbers of all inodes read, in order (comma separated)', ans: [seq.join(','), seq.join('>'), seq.join('→')].join('|'), kind: 'text' },
        { label: 'Total disk block reads for this open()', ans: 2 * k + 1, kind: 'num' },
      ],
      steps: chain.map((c, i) => `read inode ${c}, read its data, find "${i < k - 1 ? dirs[i] : file}" -> ${seq[i + 1]}`).join('\n') + `\nread inode ${target}\nInodes read: ${seq.join(', ')}; block reads = ${k} x 2 + 1 = ${2 * k + 1}`,
    };
  };
  QZ.GEN_LABEL.l15_path = 'pathname lookup';

  /* ============================== generated: directory entries ============================== */
  QZ.gens.l15_dir = () => {
    const nums = shuffle(Array.from({ length: 60 }, (_, i) => i + 5));
    const self = nums[0], parent = nums[1];
    const names = shuffle(['foo', 'bar', 'baz', 'qux', 'notes', 'img', 'todo']).slice(0, R(4, 6));
    const dead = shuffle(names.map((_, i) => i)).slice(0, R(1, 2));
    const ents = names.map((n, i) => ({ n, ino: dead.includes(i) ? 0 : nums[i + 2] }));
    const askDead = Math.random() < 0.4;
    const q = pick(ents.filter(e => (e.ino === 0) === askDead));
    const live = ents.filter(e => e.ino !== 0).length;
    const rows = [[self, '.'], [parent, '..']].concat(ents.map(e => [e.ino, e.n]));
    return {
      kind: 'sim', q: 'These are the entries of a VSFS directory /p/q (parent /p is not the root). An entry with inode number 0 is deleted.',
      state: { table: { head: ['inode number', 'name'], rows } },
      fields: [
        { label: 'Inode number of the directory /p/q', ans: self, kind: 'num' },
        { label: 'Inode number of the directory /p', ans: parent, kind: 'num' },
        { label: `Result of looking up "${q.n}" (inode number, or: not found)`, ans: q.ino ? String(q.ino) : 'not found|none|deleted|does not exist|no such file|fail', kind: 'text' },
        { label: 'Number of existing entries, excluding . and ..', ans: live, kind: 'num' },
      ],
      steps: `"." names the directory itself: ${self}\n".." names the parent /p: ${parent}\n"${q.n}": ${q.ino ? 'live entry with inode ' + q.ino : 'its inode number is 0, so it is deleted and the lookup fails'}\nLive entries: ${ents.filter(e => e.ino).map(e => e.n).join(', ')} = ${live}`,
    };
  };
  QZ.GEN_LABEL.l15_dir = 'directory entries';

  /* ============================== generated: Unix vs AFS session semantics ============================== */
  QZ.gens.l15_semantics = () => {
    const oldV = R(10, 49), newV = R(50, 99), wantNew = Math.random() < 0.6;
    for (;;) {
      const queues = [
        [['W', 'open'], ['W', 'write'], ['W', 'close']],
        [['P', 'open'], ['P', 'read'], ['P', 'read']],
        [['Q', 'open'], ['Q', 'read']],
      ];
      const ev = [];
      while (queues.some(q => q.length)) {
        const bag = []; queues.forEach(q => q.forEach(() => bag.push(q)));
        ev.push(pick(bag).shift());
      }
      let written = false, closed = false; const snap = {}, reads = [], lines = [], text = [];
      ev.forEach(([who, op], i) => {
        const n = i + 1;
        if (op === 'open') { text.push(`${n}. ${who} opens the file`); if (who !== 'W') { snap[who] = closed ? newV : oldV; lines.push(`${n}. ${who} opens ${closed ? 'after' : 'before'} W closed: its AFS session sees ${snap[who]}`); } else lines.push(`${n}. W opens`); }
        else if (op === 'write') { written = true; text.push(`${n}. W writes ${newV}`); lines.push(`${n}. W writes ${newV}: visible at once under Unix, not yet under AFS`); }
        else if (op === 'close') { closed = true; text.push(`${n}. W closes the file`); lines.push(`${n}. W closes: AFS sessions opened from now on see ${newV}`); }
        else { const u = written ? newV : oldV; reads.push({ who, n, u, a: snap[who] }); text.push(`${n}. ${who} reads`); lines.push(`${n}. ${who} reads: Unix ${u}, AFS ${snap[who]}`); }
      });
      if (!reads.some(r => r.u !== r.a) || reads.some(r => r.a === newV) !== wantNew) continue;
      const fields = [];
      reads.forEach(r => { fields.push({ label: `Step ${r.n} (${r.who} reads): value under Unix semantics`, ans: r.u, kind: 'num' }); fields.push({ label: `Step ${r.n} (${r.who} reads): value under AFS session semantics`, ans: r.a, kind: 'num' }); });
      return {
        kind: 'sim', q: `Processes W, P and Q share one file that initially contains ${oldV}. Each uses its own open session; P and Q only read. Give what each read returns.`,
        state: { text: text.join('\n') },
        fields,
        steps: lines.join('\n') + '\nUnix: a write is seen immediately. AFS session: only sessions that start after the writer\'s close see it.',
      };
    }
  };
  QZ.GEN_LABEL.l15_semantics = 'Unix vs AFS semantics';

  QZ.add([
    G(15, 'vsfs', 'l15_inodeLoc', { id: 'gen:15:171tghv', ref: 'L15 p.26-28', lvl: 2, lab: true }),
    G(15, 'index', 'l15_maxFile', { id: 'gen:15:v4nukc', ref: 'L15 p.35', lvl: 2, lab: true }),
    G(15, 'index', 'l15_level', { id: 'gen:15:a4d8tq', ref: 'L15 p.34-35', lvl: 3, lab: true }),
    G(15, 'fat', 'l15_fat', { id: 'gen:15:1vkzq5t', ref: 'L15 p.32', lvl: 2 }),
    G(15, 'extent', 'l15_extent', { id: 'gen:15:19pymry', ref: 'L15 p.36', lvl: 2 }),
    G(15, 'links', 'l15_links', { id: 'gen:15:a4g56f', ref: 'L15 p.15-16', lvl: 2 }),
    G(15, 'access path', 'l15_readIO', { id: 'gen:15:1hr1hqi', ref: 'L15 p.40', lvl: 2, lab: true }),
    G(15, 'access path', 'l15_createIO', { id: 'gen:15:cro536', ref: 'L15 p.42', lvl: 3, lab: true }),
    G(15, 'pathname', 'l15_path', { id: 'gen:15:sagzgj', ref: 'L15 p.13, p.40', lvl: 2, lab: true }),
    G(15, 'directory', 'l15_dir', { id: 'gen:15:1vkzool', ref: 'L15 p.38', lvl: 1, lab: true }),
    G(15, 'semantics', 'l15_semantics', { id: 'gen:15:17z470d', ref: 'L15 p.20', lvl: 2 }),
  ]);
})();
