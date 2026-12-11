/* Lecture 14 extension: ORDER / MATCH / SIM items (practice only) for I/O devices, HDD and SSD. */
(function () {
  const { O, X, SIM, G } = QZ.mk;
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[R(0, a.length - 1)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fix = (x, d = 3) => +x.toFixed(d);

  /* ============================== static ORDER / MATCH / SIM ============================== */
  QZ.add([
    O(14, 'I/O stack', 'Recall the five layers of the I/O stack from the top (where a request starts) to the bottom.', [
      'User processes',
      'Device-independent software',
      'Device drivers',
      'Interrupt handlers',
      'Hardware',
    ], { id: 'order:14:11slz33', mode: 'recall', distract: ['Flash translation layer', 'CPU scheduler', 'Translation lookaside buffer'], why: 'Requests flow down through these layers and replies flow back up.', ref: 'L14 p.5', lvl: 2 }),
    O(14, 'I/O stack', 'An I/O operation has just been carried out. Put the events on the upward reply path in order.', [
      'The hardware finishes performing the I/O operation',
      'The interrupt handler wakes up the driver',
      'The device driver checks the device status',
      'The device-independent software handles the result (e.g. its buffer)',
      'The user process receives the reply',
    ], { id: 'order:14:1giyddr', mode: 'order', why: 'The reply climbs the stack: hardware, interrupt handler, driver, device-independent software, user process.', ref: 'L14 p.5', lvl: 1 }),
    O(14, 'HDD access', 'An OS using LBA reads one block from an HDD whose head is on another cylinder. Recall the steps in order.', [
      'The OS issues a read for a logical block address',
      'The disk maps the LBA to a physical location',
      'The arm seeks to the target cylinder',
      'The disk waits for the sector to rotate under the head',
      'The data is transferred from the surface to the controller and host',
    ], { id: 'order:14:elvu21', mode: 'recall', distract: ['The OS computes the cylinder, head and sector from the disk geometry', 'The controller erases the target block', 'The FTL looks up its page map table'], why: 'With LBA the disk, not the OS, does the physical mapping. Then T = seek + rotation + transfer.', ref: 'L14 p.10-11', lvl: 2 }),
    O(14, 'flash erase', 'Follow one NAND flash location through its life. Put the events in order.', [
      'The block is erased, so all of its bits are 1',
      'A page is programmed: selected bits change from 1 to 0',
      'The software needs some of those 0 bits to become 1 again',
      'The whole block containing the page is erased',
    ], { id: 'order:14:1mvvpd6', mode: 'order', why: 'Programming only goes 1 -> 0. Getting a 1 back requires a bulk (block) erase.', ref: 'L14 p.22', lvl: 1 }),
    O(14, 'FTL read', 'A host reads a logical page from a page-mapped SSD. Recall the steps in order.', [
      'The host requests a logical page number',
      'The FTL indexes the page map table with that number',
      'The table entry gives the physical page number (PPN)',
      'The flash page at that PPN is read',
    ], { id: 'order:14:38gwb4', mode: 'recall', distract: ['The block containing the page is erased', 'The data is programmed into the next free page', 'The disk arm seeks to the cylinder of that page'], why: 'A read only translates the address; it changes neither the map nor the flash.', ref: 'L14 p.26', lvl: 1 }),
    O(14, 'FTL write', 'The host overwrites a logical page that is already mapped, and free pages exist. Recall what happens, in order.', [
      'The host issues a write to the same logical page number as before',
      'The FTL chooses the next free physical page',
      'The new data is programmed into that free page',
      'The mapping entry is redirected to the new page and the old page is marked invalid',
    ], { id: 'order:14:s1u24t', mode: 'recall', distract: ['The old physical page is reprogrammed in place', 'The block holding the old page is erased before anything is written', 'The host is told to use a new logical page number'], why: 'No in-place update: write elsewhere, then fix the map and invalidate the stale copy.', ref: 'L14 p.25, 27-30', lvl: 2 }),
    O(14, 'HDD geometry', 'Order these HDD units from the smallest to the largest.', [
      'A sector',
      'A track (one concentric circle on a platter)',
      'A cylinder (same-radius tracks across the platters)',
      'All cylinders of the whole drive',
    ], { id: 'order:14:7xmf94', mode: 'order', why: 'Sectors make up a track, same-radius tracks make up a cylinder, and the cylinders cover the drive.', ref: 'L14 p.9', lvl: 1 }),

    X(14, 'device interface', 'Match each device-interaction concern with the two alternatives the lecture gives for it.', [
      ['Control', 'Special instructions (`in`/`out`) vs. memory-mapped I/O'],
      ['Data transfer', 'Programmed I/O vs. DMA'],
      ['Status check', 'Polling vs. interrupts'],
    ], { id: 'match:14:16ub9fw', why: 'Three independent design choices: how to command the device, how to move data, how to learn its state.', ref: 'L14 p.3', lvl: 1 }),
    X(14, 'I/O stack', 'Match each I/O stack layer with its job.', [
      ['User processes', 'Make the I/O call, format I/O, spooling'],
      ['Device-independent software', 'Naming, protection, blocking, buffering, allocation'],
      ['Device drivers', 'Set up device registers, check status'],
      ['Interrupt handlers', 'Wake up the driver when I/O has completed'],
      ['Hardware', 'Perform the I/O operation'],
    ], { id: 'match:14:3owznp', why: 'Common services sit above the device-specific driver code.', ref: 'L14 p.5', lvl: 1 }),
    X(14, 'HDD geometry', 'Match each HDD term with its description.', [
      ['Spindle', 'The shaft on which the platters rotate'],
      ['Track', 'One concentric circle on a platter'],
      ['Sector', 'A piece of a track'],
      ['Cylinder', 'The tracks of equal radius across all platters'],
      ['Read-write head', 'Sits at the end of an arm and accesses the surface'],
    ], { id: 'match:14:1q6nytl', why: 'The arm assembly moves the heads between cylinders while the spindle rotates the platters.', ref: 'L14 p.9', lvl: 1 }),
    X(14, 'NAND constraints', 'Match each NAND flash constraint with the technique that addresses it.', [
      ['No in-place update', 'Sector remapping (address translation)'],
      ['Bit errors', 'Error correction codes'],
      ['Factory-marked or run-time bad blocks', 'Bad block remapping'],
      ['Limited program/erase cycles', 'Wear-leveling'],
    ], { id: 'match:14:1e7li57', why: 'The SSD software hides each physical limitation behind its own technique.', ref: 'L14 p.21', lvl: 1 }),
    X(14, 'flash operations', 'Match each item with how it behaves in NAND flash.', [
      ['Program (write)', 'Changes bits 1 -> 0, one page at a time'],
      ['Erase', 'Changes bits 0 -> 1, one whole block at a time'],
      ['Read', 'Retrieves stored data without changing any bit'],
      ['Overwrite in place', 'Not supported; new data must go somewhere else'],
    ], { id: 'match:14:4d5b9a', why: 'The erase unit is larger than the program unit, which is why in-place update is impractical.', ref: 'L14 p.22, 25', lvl: 2 }),
    X(14, 'SSD internals', 'Match each part inside an SSD with its role.', [
      ['Host interface controller', 'Connects to the host over SATA, SAS or PCIe'],
      ['Embedded CPU with SRAM', 'Executes software inside the drive'],
      ['DRAM controller', 'Manages the DRAM outside the controller chip'],
      ['Flash controllers', 'Drive separate flash memory buses to NAND arrays in parallel'],
    ], { id: 'match:14:1mgcp8s', why: 'Several flash controllers on separate buses let the SSD access NAND in parallel.', ref: 'L14 p.24', lvl: 2 }),
    X(14, 'SSD terms', 'Match each term with its meaning.', [
      ['FTL', 'Software layer that makes flash emulate a block device'],
      ['Page map table', 'Translates a logical page number to a physical page number'],
      ['TRIM', 'Command used so that deletions are made known to the SSD'],
      ['F2FS', 'A flash-aware file system in Linux'],
      ['Invalid page', 'A physical page still holding an outdated copy'],
    ], { id: 'match:14:pioa9m', why: 'The map and invalidation belong to the FTL; TRIM and flash-aware file systems are OS-side support.', ref: 'L14 p.23-31', lvl: 2 }),
    X(14, 'NAND types', 'Match each NAND type with its properties.', [
      ['SLC', '1 bit per cell, endurance bound below 100K P/E cycles'],
      ['MLC', '2 bits per cell, endurance bound below 3K P/E cycles'],
      ['TLC', '3 bits per cell, endurance bound below 1K P/E cycles'],
    ], { id: 'match:14:6f36ci', why: 'Packing more bits into a cell lowers the number of program/erase cycles it survives.', ref: 'L14 p.17, 21', lvl: 2 }),

    SIM(14, 'addressing', 'A disk uses LBA with 512-byte blocks. Requests are written as <start LBA, number of blocks>. The host issues Read <6, 3> and then Write <14, 5>.', { text: 'Read  <6, 3>\nWrite <14, 5>' }, [
      { label: 'Last LBA covered by the read', ans: 8 },
      { label: 'Last LBA covered by the write', ans: 18 },
      { label: 'Number of bytes written', ans: 2560, unit: 'bytes' },
    ], { id: 'sim:14:3te9vj', steps: 'Read <6, 3> covers LBA 6, 7, 8.\nWrite <14, 5> covers LBA 14, 15, 16, 17, 18.\nBytes written = 5 x 512 = 2560.', ref: 'L14 p.10', lvl: 1 }),
  ]);

  /* ============================== generated: rotation and seek ============================== */
  QZ.gens.l14_rotation = () => {
    const rpm = pick([3600, 4000, 5000, 5400, 6000, 7200, 10000, 12000, 15000]);
    const full = pick([9, 12, 15, 18, 21, 24, 27]);
    const rev = 60000 / rpm, rot = rev / 2, seek = full / 3;
    return {
      kind: 'sim', q: 'Estimate the positioning time of a random HDD access. Use the lecture\'s rules for the average rotational delay and for the average seek time. Answer in ms (2 decimals).',
      state: { text: `Spindle speed: ${rpm.toLocaleString('en-US')} RPM\nFull seek time: ${full} ms` },
      fields: [
        { label: 'Time of one full revolution (ms)', ans: fix(rev), kind: 'num', unit: 'ms', tol: 0.01 },
        { label: 'Average rotational delay (ms)', ans: fix(rot), kind: 'num', unit: 'ms', tol: 0.01 },
        { label: 'Average seek time (ms)', ans: fix(seek), kind: 'num', unit: 'ms', tol: 0.01 },
        { label: 'Average seek + average rotational delay (ms)', ans: fix(seek + rot), kind: 'num', unit: 'ms', tol: 0.01 },
      ],
      steps: `1. One revolution = 60 / ${rpm} s = ${fix(rev)} ms\n2. Average rotational delay = half a revolution = ${fix(rot)} ms\n3. Average seek = full seek / 3 = ${full} / 3 = ${fix(seek)} ms\n4. Positioning time = ${fix(seek)} + ${fix(rot)} = ${fix(seek + rot)} ms`,
    };
  };
  QZ.GEN_LABEL.l14_rotation = 'rotational delay and average seek';

  /* ============================== generated: T_I/O and throughput ============================== */
  QZ.gens.l14_tio = () => {
    const seek = pick([3, 4, 5, 6, 8, 9]), rpm = pick([6000, 10000, 12000, 15000, 5000]);
    const rate = pick([50, 100, 125, 200, 250]), kb = pick([4, 8, 16, 64, 128, 250, 500, 1000]);
    const rot = 30000 / rpm, xfer = kb / rate, tio = seek + rot + xfer, thr = kb / tio;
    return {
      kind: 'sim', q: 'Compute the time and throughput of ONE random read on this HDD. Use 1 KB = 1000 B and 1 MB = 10^6 B.',
      state: { table: { head: ['Parameter', 'Value'], rows: [['Average seek', `${seek} ms`], ['Spindle speed', `${rpm} RPM`], ['Transfer rate', `${rate} MB/s`], ['Request size', `${kb} KB`]] } },
      fields: [
        { label: 'T_rotation, average (ms)', ans: fix(rot, 4), kind: 'num', unit: 'ms', tol: 0.01 },
        { label: 'T_transfer (ms)', ans: fix(xfer, 4), kind: 'num', unit: 'ms', tol: 0.01 },
        { label: 'T_I/O (ms)', ans: fix(tio, 4), kind: 'num', unit: 'ms', tol: 0.01 },
        { label: 'Throughput R_I/O (MB/s)', ans: fix(thr, 4), kind: 'num', tol: 0.02 },
      ],
      steps: `1. T_rotation = 60 / ${rpm} / 2 s = ${fix(rot, 4)} ms\n2. T_transfer = ${kb} KB / ${rate} MB/s = ${fix(xfer, 4)} ms\n3. T_I/O = ${seek} + ${fix(rot, 4)} + ${fix(xfer, 4)} = ${fix(tio, 4)} ms\n4. R_I/O = ${kb} KB / ${fix(tio, 4)} ms = ${fix(thr, 4)} MB/s (KB per ms equals MB per s)`,
    };
  };
  QZ.GEN_LABEL.l14_tio = 'T_I/O and throughput of a random read';

  /* ============================== generated: random vs sequential ============================== */
  QZ.gens.l14_randseq = () => {
    const seek = pick([4, 5, 6, 7, 8]), rot = pick([2, 3, 4, 5]), rate = pick([50, 100, 200]);
    const n = pick([100, 200, 500, 1000, 2000]), kb = pick([4, 8, 16]);
    const xfer = kb / rate, one = seek + rot + xfer, rand = n * one, total = n * kb, seq = seek + rot + total / rate;
    return {
      kind: 'sim', q: 'The same amount of data is read in two ways. Random: every request pays one average seek, one average rotational delay and its transfer. Sequential: a single seek and a single rotational delay, then continuous transfer. Use 1 KB = 1000 B and 1 MB = 10^6 B.',
      state: { text: `Average seek = ${seek} ms\nAverage rotational delay = ${rot} ms\nTransfer rate = ${rate} MB/s\nData: ${n} requests of ${kb} KB each` },
      fields: [
        { label: 'Time of one random request (ms)', ans: fix(one, 4), kind: 'num', unit: 'ms', tol: 0.005 },
        { label: 'Total random time (ms)', ans: fix(rand, 4), kind: 'num', unit: 'ms', tol: 0.005 },
        { label: 'Total sequential time (ms)', ans: fix(seq, 4), kind: 'num', unit: 'ms', tol: 0.005 },
        { label: 'Random time / sequential time', ans: fix(rand / seq, 3), kind: 'num', tol: 0.02 },
      ],
      steps: `1. One random request = ${seek} + ${rot} + ${kb}/${rate} = ${fix(one, 4)} ms\n2. Random total = ${n} x ${fix(one, 4)} = ${fix(rand, 4)} ms\n3. Sequential = ${seek} + ${rot} + ${total} KB / ${rate} MB/s = ${seek + rot} + ${fix(total / rate, 4)} = ${fix(seq, 4)} ms\n4. Ratio = ${fix(rand, 4)} / ${fix(seq, 4)} = ${fix(rand / seq, 3)}\nRandom I/O pays the mechanical delays ${n} times.`,
    };
  };
  QZ.GEN_LABEL.l14_randseq = 'random vs sequential HDD time';

  /* ============================== generated: FTL page-mapping trace ============================== */
  QZ.gens.l14_ftl = () => {
    const P = 4;
    const ids = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const k = R(5, 7), old = ids.slice(0, k), fresh = ids[k];
    const a = old[R(0, k - 1)], b = pick(old.filter(x => x !== a));
    // writes: update a, a brand-new page, update b, then rewrite one of a / fresh / another old page
    const writes = shuffle([a, fresh, b]);
    writes.push(pick([a, b, fresh, pick(old.filter(x => x !== a && x !== b))]));
    const map = {}; old.forEach((l, i) => { map[l] = i; });
    const invalid = []; let next = k; const log = [];
    writes.forEach(l => {
      const prev = map[l];
      if (prev !== undefined) invalid.push(prev);
      map[l] = next;
      log.push(`write ${l}: program PPN ${next}; map[${l}] ${prev === undefined ? '= ' + next + ' (new entry)' : prev + ' -> ' + next + ', PPN ' + prev + ' invalid'}`);
      next++;
    });
    const inv = invalid.slice().sort((x, y) => x - y);
    const x = pick(writes.slice(0, 3));
    const y = pick(Object.keys(map).map(Number).filter(l => l !== x));
    const valid1 = [4, 5, 6, 7].filter(p => p < next && !invalid.includes(p)).length;
    const rows = old.map((l, i) => [l, i]).sort((u, v) => u[0] - v[0]);
    return {
      kind: 'sim', q: `A page-mapped FTL has ${P} pages per flash block; PPNs are numbered from 0 and PPN p lies in block floor(p/${P}). Every write goes to the lowest free PPN, and no erase or garbage collection happens. Apply the four writes in order.`,
      state: { text: `Used PPNs: 0-${k - 1}; PPN ${k} onward are free.\nNew writes (logical page numbers), in order: ${writes.join(', ')}`, table: { head: ['Logical page', 'PPN'], rows } },
      fields: [
        { label: `Final PPN of logical page ${x}`, ans: map[x], kind: 'num' },
        { label: `Final PPN of logical page ${y}`, ans: map[y], kind: 'num' },
        { label: 'All invalid PPNs afterwards (ascending, comma separated)', ans: inv.join(', '), kind: 'text' },
        { label: 'Number of valid pages left in block 1', ans: valid1, kind: 'num' },
      ],
      steps: log.join('\n') + `\n-> map[${x}] = ${map[x]}, map[${y}] = ${map[y]}, invalid PPNs: ${inv.join(', ')}\nBlock 1 holds PPN 4-7; ${valid1} of them are still valid.`,
    };
  };
  QZ.GEN_LABEL.l14_ftl = 'FTL page-mapping write trace';

  /* ============================== generated: FTL read lookup ============================== */
  QZ.gens.l14_ftlRead = () => {
    const P = pick([4, 8, 16]);
    const ls = shuffle(Array.from({ length: 16 }, (_, i) => i)).slice(0, 6).sort((x, y) => x - y);
    const ps = shuffle(Array.from({ length: P * 8 }, (_, i) => i)).slice(0, 6);
    const [i, j] = shuffle([0, 1, 2, 3, 4, 5]).slice(0, 2);
    const p = ps[i], q = ps[j];
    return {
      kind: 'sim', q: `A page-mapped SSD has ${P} pages per flash block. PPNs are numbered from 0, block by block. The host reads logical page ${ls[i]} and then logical page ${ls[j]}.`,
      state: { table: { head: ['Logical page', 'PPN'], rows: ls.map((l, n) => [l, ps[n]]) } },
      fields: [
        { label: `PPN read for logical page ${ls[i]}`, ans: p, kind: 'num' },
        { label: `Block number (PBN) of that page`, ans: Math.floor(p / P), kind: 'num' },
        { label: `Page index inside that block (starting at 0)`, ans: p % P, kind: 'num' },
        { label: `Block number (PBN) accessed for logical page ${ls[j]}`, ans: Math.floor(q / P), kind: 'num' },
      ],
      steps: `1. Look up logical page ${ls[i]} in the map: PPN ${p}\n2. PBN = floor(${p} / ${P}) = ${Math.floor(p / P)}\n3. Index in block = ${p} mod ${P} = ${p % P}\n4. Logical page ${ls[j]} maps to PPN ${q}, PBN = floor(${q} / ${P}) = ${Math.floor(q / P)}\nA read changes neither the map nor the flash contents.`,
    };
  };
  QZ.GEN_LABEL.l14_ftlRead = 'FTL read address lookup';

  /* ============================== generated: program / erase bits ============================== */
  QZ.gens.l14_bits = () => {
    let a, b, up;
    const zeros = s => [...s].filter(c => c === '0').length;
    do {
      a = Array.from({ length: 8 }, () => pick(['0', '1'])).join('');
      b = Array.from({ length: 8 }, () => pick(['0', '1'])).join('');
      up = [...a].filter((c, i) => c === '0' && b[i] === '1').length;
    } while (zeros(a) < 2 || zeros(a) > 6 || zeros(b) < 1 || zeros(b) > 6 || up < 1);
    const pos = [...a].map((c, i) => (c === '0' && b[i] === '1' ? i + 1 : 0)).filter(Boolean);
    return {
      kind: 'sim', q: 'A tiny 8-bit flash location illustrates program and erase. It is freshly erased, then programmed to pattern A. Later it must hold pattern B instead.',
      state: { text: `Pattern A: ${a}\nPattern B: ${b}` },
      fields: [
        { label: 'Bits changed 1 -> 0 when A is programmed after the first erase', ans: zeros(a), kind: 'num' },
        { label: 'Bit positions that would have to go 0 -> 1 to turn A into B', ans: up, kind: 'num' },
        { label: 'Bits changed 1 -> 0 when B is programmed after erasing again', ans: zeros(b), kind: 'num' },
      ],
      steps: `1. Erased state: 11111111\n2. Program A -> ${a}: ${zeros(a)} bit(s) go 1 -> 0\n3. A -> B needs 0 -> 1 at position(s) ${pos.join(', ')} (from the left, starting at 1): ${up} bit(s). Programming cannot do this.\n4. Erase (whole block): 11111111\n5. Program B -> ${b}: ${zeros(b)} bit(s) go 1 -> 0`,
    };
  };
  QZ.GEN_LABEL.l14_bits = 'flash program / erase bit changes';

  QZ.add([
    G(14, 'HDD performance', 'l14_rotation', { id: 'gen:14:h687wl', ref: 'L14 p.11-12', lvl: 2 }),
    G(14, 'HDD performance', 'l14_tio', { id: 'gen:14:1vkan29', ref: 'L14 p.11-12', lvl: 2 }),
    G(14, 'HDD performance', 'l14_randseq', { id: 'gen:14:ye4g8z', ref: 'L14 p.12', lvl: 3 }),
    G(14, 'FTL', 'l14_ftl', { id: 'gen:14:1vkabkr', ref: 'L14 p.26-30', lvl: 3 }),
    G(14, 'FTL', 'l14_ftlRead', { id: 'gen:14:3fh8hj', ref: 'L14 p.26', lvl: 2 }),
    G(14, 'NAND', 'l14_bits', { id: 'gen:14:rmvkx3', ref: 'L14 p.22', lvl: 2 }),
  ]);
})();
