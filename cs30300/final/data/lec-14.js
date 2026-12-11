/* Lecture 14: I/O devices and storage (HDD, SSD) */
(function () {
  const { C, TF, M, N } = QZ.mk;
  QZ.add([
    /* ---------- cloze ---------- */
    C(14, 'device interface', 'A driver reads the status register to learn whether a device is busy, writes the operation it wants into the {{command}} register, and moves the payload through the data register.', { id: 'cloze:14:e10n7j', ref: 'L14 p.3', lvl: 1 }),
    C(14, 'device interface', 'If device registers are reached with ordinary load and store instructions rather than x86 `in`/`out`, the system uses {{memory-mapped I/O|memory mapped I/O|MMIO|memory-mapped IO}}.', { id: 'cloze:14:13x2d84', ref: 'L14 p.3', lvl: 1 }),
    C(14, 'data transfer', 'A transfer in which the CPU itself moves the data through the device, instead of handing the copy to a DMA engine, is called {{programmed I/O|PIO|programmed IO}}.', { id: 'cloze:14:15r0fws', ref: 'L14 p.3', lvl: 1 }),
    C(14, 'status check', 'A CPU can find out that a request finished either by repeatedly checking the device (named {{polling|poll}}) or by being notified through an {{interrupt|interrupts}}.', { id: 'cloze:14:fgo23y', ref: 'L14 p.3', lvl: 1 }),
    C(14, 'device interface', 'Behind the register interface, a device\'s own micro-controller runs software called {{firmware}}, which the OS does not need to see.', { id: 'cloze:14:sivxjd', ref: 'L14 p.3', lvl: 2 }),
    C(14, 'device classes', 'A tape stores fixed-size units that each have an address, so it is a {{block}} device; a printer consumes a non-addressable stream, so it is a {{character|char}} device.', { id: 'cloze:14:11jq5ki', ref: 'L14 p.4', lvl: 1 }),
    C(14, 'drivers', 'Code written specifically for one kind of device, which the rest of the kernel calls through a standard interface, is a {{device driver|driver}}.', { id: 'cloze:14:17z03yk', ref: 'L14 p.6', lvl: 1 }),
    C(14, 'drivers', 'Loading a driver while the system is already running matters especially for {{hot pluggable|hot-pluggable|hot plug|hot-plug|hot swappable}} devices.', { id: 'cloze:14:sdj0bb', ref: 'L14 p.6', lvl: 2 }),
    C(14, 'secondary storage', 'Secondary storage cannot be accessed by machine load instructions; it is presented as an array of {{sectors|sector}}, commonly 512 or {{4096|4 KB|4KB|4K|4 KiB|4KiB}} bytes each.', { id: 'cloze:14:fv4zzx', ref: 'L14 p.8', lvl: 1 }),
    C(14, 'HDD geometry', 'Pick the tracks having the same radius on every platter of a disk: together they are called a {{cylinder}}.', { id: 'cloze:14:2vsvjm', ref: 'L14 p.9', lvl: 1 }),
    C(14, 'addressing', 'An OS that must name each disk block by cylinder, head and sector uses the {{CHS|cylinder-head-sector}} scheme; one that names it by a single index into an array of blocks uses {{LBA|logical block addressing|logical block address}}.', { id: 'cloze:14:1b46pn3', ref: 'L14 p.10', lvl: 1 }),
    C(14, 'HDD performance', 'The time spent moving the arm to the target cylinder is the {{seek}} time; the following wait for the sector to come under the head is the {{rotational|rotation}} delay.', { id: 'cloze:14:14k5hzy', ref: 'L14 p.11', lvl: 1 }),
    C(14, 'HDD performance', 'As a rule of thumb, the average seek time of a disk is about {{1/3|one third|a third|one-third}} of its full seek time.', { id: 'cloze:14:aou5x', ref: 'L14 p.11', lvl: 1 }),
    C(14, 'disk scheduling', 'A disk scheduler that may leave the disk idle for a moment, hoping a better request arrives soon, is called {{non-work-conserving|non work conserving|nonworkconserving}}.', { id: 'cloze:14:u2gjo4', ref: 'L14 p.13', lvl: 2 }),
    C(14, 'HDD contract', 'One clause of the HDD "unwritten contract" says the media writes exactly as much as the host issues, meaning there is no {{write amplification}}.', { id: 'cloze:14:1tvpjm2', ref: 'L14 p.14', lvl: 2 }),
    C(14, 'NAND', 'Each NAND flash page is made of a data area plus a {{spare|spare data|OOB|out-of-band}} area.', { id: 'cloze:14:1cim9ju', ref: 'L14 p.16', lvl: 2 }),
    C(14, 'secondary storage', 'An HDD keeps its data across power loss, so it is {{persistent|non-volatile|nonvolatile}} storage, but one access takes on the order of {{milliseconds|ms|millisecond}}.', { id: 'cloze:14:fpc6qg', ref: 'L14 p.8', lvl: 1 }),
    C(14, 'NAND', 'On NAND flash, data is programmed one {{page}} at a time, but it can only be erased one {{block}} at a time.', { id: 'cloze:14:6nww5k', ref: 'L14 p.22', lvl: 1 }),
    C(14, 'NAND', 'Programming flash can change a bit only from {{1|one}} to {{0|zero}}; the opposite direction needs an erase.', { id: 'cloze:14:i4lnvy', ref: 'L14 p.22', lvl: 1 }),
    C(14, 'NAND constraints', 'A flash block survives only a limited number of program/erase cycles, so the SSD spreads this wear across blocks, a technique named {{wear-leveling|wear leveling|wear levelling}}.', { id: 'cloze:14:sz65sq', ref: 'L14 p.21', lvl: 1 }),
    C(14, 'NAND constraints', 'NAND cells can return flipped bits; the standard remedy is {{ECC|error correction codes|error correcting codes|error correction code|error-correcting code|error correction}}.', { id: 'cloze:14:1xmmf32', ref: 'L14 p.21', lvl: 1 }),
    C(14, 'FTL', 'An SSD can look like an ordinary disk to the file system because a software layer called the {{FTL|flash translation layer}} hides the erase operation and related flash limits.', { id: 'cloze:14:r1xz2x', ref: 'L14 p.23', lvl: 1 }),
    C(14, 'FTL', 'After the FTL writes the new version of a logical page to a different physical page, it marks the previous physical page {{invalid|invalidated|stale}}.', { id: 'cloze:14:o4ts96', ref: 'L14 p.30', lvl: 1 }),
    C(14, 'OS support', 'So that an SSD learns that deleted data no longer needs to be kept, the OS issues the {{TRIM}} command.', { id: 'cloze:14:j1oppq', ref: 'L14 p.31', lvl: 1 }),

    /* ---------- true / false ---------- */
    TF(14, 'architecture', 'In a modern system, the bandwidth of the connections generally gets smaller the farther they are from the CPU.', true, 'Memory channels and CPU links are fastest; links behind the PCH are slower.', { id: 'tf:14:w7t98y', ref: 'L14 p.2', lvl: 1 }),
    TF(14, 'I/O stack', 'In the layered I/O stack, naming, protection and buffering are jobs of the device drivers.', false, 'They belong to the device-independent software. Drivers set up device registers and check status.', { id: 'tf:14:pj7b6l', ref: 'L14 p.5', lvl: 2 }),
    TF(14, 'drivers', 'A kernel can support a driver only if that driver was statically linked into it before booting.', false, 'Drivers may also be selectively loaded at boot time or dynamically loaded during execution.', { id: 'tf:14:x09liv', ref: 'L14 p.6', lvl: 1 }),
    TF(14, 'secondary storage', 'A CPU can execute instructions stored on an HDD directly with machine load instructions, without bringing them into primary memory first.', false, 'Secondary storage does not permit direct execution or retrieval through load instructions.', { id: 'tf:14:1skiibq', ref: 'L14 p.8', lvl: 1 }),
    TF(14, 'HDD performance', 'Seek time is exactly proportional to the number of cylinders the arm has to cross.', false, 'It depends on the cylinder distance, but not purely linearly.', { id: 'tf:14:1mu6zgi', ref: 'L14 p.11', lvl: 2 }),
    TF(14, 'HDD performance', 'For small random reads on an HDD, doubling only the maximum transfer rate would nearly double the throughput.', false, 'The time is almost entirely seek + rotation; transfer is a tiny fraction of a 4 KB access.', { id: 'tf:14:39zbx9', ref: 'L14 p.12', lvl: 2 }),
    TF(14, 'disk scheduling', 'A work-conserving disk scheduler does not leave the disk idle on purpose while a request is waiting to be served.', true, 'It always works when there is work. Waiting for an anticipated request is what a non-work-conserving scheduler does.', { id: 'tf:14:e13zn3', ref: 'L14 p.13', lvl: 2 }),
    TF(14, 'disk scheduling', 'For disk scheduling, where the head is relative to a request matters more than how long the request is.', true, 'Seeks are very expensive, which makes disk scheduling quite different from CPU scheduling.', { id: 'tf:14:2rtxak', ref: 'L14 p.13', lvl: 2 }),
    TF(14, 'NAND', 'A flash "block" and a file-system "block" name the same unit: a flash block is exactly one page.', false, 'A flash block is the erase unit and contains many pages; it differs from the disk/file-system block.', { id: 'tf:14:1p47u9j', ref: 'L14 p.16', lvl: 1 }),
    TF(14, 'NAND', 'A NAND controller can erase one chosen page while leaving the other pages of the same flash block untouched.', false, 'The erase unit is a whole block (bulk erase); only programming is per page.', { id: 'tf:14:ravb2o', ref: 'L14 p.22', lvl: 1 }),
    TF(14, 'NAND constraints', 'Bad block remapping in an SSD has to cope with blocks that go bad during use as well as blocks marked bad at the factory.', true, 'Bad blocks are both factory-marked and run-time.', { id: 'tf:14:1s20dsv', ref: 'L14 p.21', lvl: 1 }),
    TF(14, 'FTL', 'When the host overwrites a logical block on an SSD, it must from then on use a new LBA that names the new flash location.', false, 'The host keeps the same LBA; only the FTL\'s mapping entry changes from the old location to the new one.', { id: 'tf:14:1hg1y6j', ref: 'L14 p.25', lvl: 2 }),
    TF(14, 'FTL', 'As soon as the FTL has remapped a logical page, the old physical page can be programmed again right away with other data.', false, 'The old page is only invalid. It cannot be overwritten; its whole block has to be erased first.', { id: 'tf:14:1i8mxfd', ref: 'L14 p.30', lvl: 2 }),
    TF(14, 'SSD summary', 'In NAND flash the unit of erase is larger than the unit of read/write.', true, 'This mismatch is one of the "beast" properties.', { id: 'tf:14:r2yk4v', ref: 'L14 p.32', lvl: 1 }),
    TF(14, 'HDD geometry', 'In an HDD, the disk controller, buffer and host interface are electronic parts, whereas the rotating disks and the arm assembly are the mechanical parts.', true, 'This is the mechanical / electronics split of the HDD architecture.', { id: 'tf:14:1g0q3g5', ref: 'L14 p.9', lvl: 1 }),
    TF(14, 'HDD contract', 'A modern disk can accept queued commands and schedule the order in which it serves them.', true, 'Modern disks support command queueing and scheduling.', { id: 'tf:14:15dqcp7', ref: 'L14 p.14', lvl: 1 }),
    TF(14, 'NAND', 'Like NOR flash, NAND flash is programmed in units of a single byte or word.', false, 'NOR programs a byte or word; NAND programs a whole page. NAND erases a block.', { id: 'tf:14:mqo7gt', ref: 'L14 p.22', lvl: 2 }),
    TF(14, 'NAND', 'NAND flash serves not only SSDs but also smartphone storage such as eMMC and UFS, and memory cards.', true, 'USB flash drives, SD/MMC cards and many embedded devices also use it.', { id: 'tf:14:1hdc4uh', ref: 'L14 p.18', lvl: 1 }),
    TF(14, 'OS support', 'To support SSDs, the lecture suggests a more elaborate I/O scheduler than the one used for HDDs.', false, 'It suggests a simpler I/O scheduler.', { id: 'tf:14:j3kkjc', ref: 'L14 p.31', lvl: 1 }),

    /* ---------- select all ---------- */
    M(14, 'device interface', 'Select all correct statements about how a CPU interacts with an I/O device.', [
      'With memory-mapped I/O, device registers are accessed with load and store instructions',
      'With programmed I/O, a DMA engine copies the data while the CPU does not touch it',
      'With polling, the CPU keeps checking the device status itself',
      'The x86 `in` and `out` instructions are an example of special I/O instructions',
    ], 'acd', 'b describes DMA. Control, data transfer and status check are three separate design choices.', { id: 'mcq:14:zaw1on', ref: 'L14 p.3', lvl: 1 }),
    M(14, 'status check', 'A device finishes each request almost immediately, while a second device takes many milliseconds per request. Which choices are reasonable?', [
      'Use interrupts for the slow device so the CPU can run other work while waiting',
      'Poll the slow device in a tight loop, since this wastes the fewest CPU cycles',
      'Polling can be the better choice for the very fast device',
      'Once interrupts are chosen, the device must also move data with programmed I/O',
    ], 'ac', 'Fast devices favor polling and slow ones favor interrupts. Status checking and data transfer are independent choices.', { id: 'mcq:14:oz6klw', ref: 'L14 p.3', lvl: 2 }),
    M(14, 'device classes', 'Which of these are character devices (as classified in the lecture)?', [
      'Disk',
      'Keyboard',
      'Tape',
      'Mouse',
    ], 'bd', 'Disks and tapes are block devices; keyboards and mice produce streams of characters.', { id: 'mcq:14:tmqp9x', ref: 'L14 p.4', lvl: 1 }),
    M(14, 'I/O stack', 'Which jobs belong to the device-independent software layer of the I/O stack?', [
      'Setting up the device registers',
      'Naming and protection',
      'Waking up the driver when the I/O has completed',
      'Buffering and allocation',
    ], 'bd', 'a is the device driver, c is the interrupt handler.', { id: 'mcq:14:18oev46', ref: 'L14 p.5', lvl: 2 }),
    M(14, 'drivers', 'Select all correct statements about device drivers.', [
      'One driver written for a disk normally works unchanged for every other kind of device',
      'They need a well-defined model and a standard interface',
      'Some systems load only selected drivers during boot',
      'A driver can be loaded into a running system, e.g. when a device is plugged in',
    ], 'bcd', 'Drivers are device-specific code; the great variety of devices and protocols is the challenge.', { id: 'mcq:14:ls4a5s', ref: 'L14 p.6', lvl: 2 }),
    M(14, 'HDD performance', 'Select all correct statements about the time of one HDD request.', [
      'The average rotational delay equals the time of one full revolution',
      'A higher RPM shortens the rotational delay',
      'Seek time depends on how many cylinders the arm must travel',
      'Transfer time grows with the amount of data requested',
    ], 'bcd', 'The average rotational delay is half a revolution, 60 / RPM / 2 seconds.', { id: 'mcq:14:1hr1n5t', ref: 'L14 p.11', lvl: 1 }),
    M(14, 'HDD performance', 'Program A reads 100 MB sequentially from an HDD. Program B reads many 4 KB blocks scattered at random over the same disk. Which statements are correct?', [
      'For B, each request pays seek and rotational delay, which dwarf its transfer time',
      'For A, the total time is dominated by data transfer',
      'B\'s throughput is close to the maximum transfer rate because its requests are small',
      'A\'s throughput is higher than B\'s by two orders of magnitude or more',
    ], 'abd', 'In the lecture examples random 4 KB reads reach under 1 MB/s while sequential reads reach about the maximum transfer rate (over 100 MB/s).', { id: 'mcq:14:1octty8', ref: 'L14 p.12', lvl: 2 }),
    M(14, 'HDD contract', 'Which statements are part of the "unwritten contract" of HDDs?', [
      'Sequential accesses are much better than random accesses',
      'The media wears down after a limited number of writes',
      'Requests to distant LBAs lead to longer seek times',
      'The amount of data written equals the amount of data issued',
    ], 'acd', 'The HDD contract says the media does NOT wear down; limited lifetime is a flash property.', { id: 'mcq:14:d6uzou', ref: 'L14 p.14', lvl: 2 }),
    M(14, 'NAND types', 'Select all correct statements about SLC, MLC and TLC NAND.', [
      'An SLC cell stores one bit, so one voltage reference point separates its two states',
      'An MLC cell has four voltage states separated by three reference points',
      'MLC states are spaced farther apart than SLC states',
      'TLC allows fewer program/erase cycles than MLC',
    ], 'abd', 'More bits per cell means more states packed into the voltage range (narrower spacing) and lower endurance.', { id: 'mcq:14:u1mdfm', ref: 'L14 p.17', lvl: 2 }),
    M(14, 'NAND constraints', 'A file system keeps rewriting the same logical block of an SSD. Which statements are correct?', [
      'The FTL can send each new version to a different physical page and update its mapping',
      'Wear-leveling aims to keep the erase cycles from piling up on only a few blocks',
      'The FTL programs each new version over the previous one in the same physical page',
      'ECC is the technique that raises the number of erase cycles a block gets by spreading writes',
    ], 'ab', 'NAND allows no in-place update (c). ECC corrects bit errors; spreading writes is wear-leveling (d).', { id: 'mcq:14:fzetgr', ref: 'L14 p.21', lvl: 2 }),
    M(14, 'SSD internals', 'Which parts are found in the SSDs shown in the lecture?', [
      'NAND flash chips',
      'A controller with embedded processor(s)',
      'An arm assembly with a read-write head',
      'DRAM',
    ], 'abd', 'An SSD has no moving parts such as an arm or head; those belong to an HDD.', { id: 'mcq:14:1wk0745', ref: 'L14 p.19', lvl: 1 }),
    M(14, 'HDD vs SSD', 'The lecture compares a 2 TB SATA SSD with a 2 TB SATA HDD. Which statements match that comparison?', [
      'The SSD costs more per gigabyte',
      'The HDD delivers more random 4 KB writes per second',
      'The performance gap is far larger for random 4 KB I/O than for sequential I/O',
      'The SSD draws less power than the HDD when idle',
    ], 'acd', 'Random IOPS differ by hundreds to thousands of times, sequential rates only by roughly four times. The SSD\'s active power is higher, its idle power lower.', { id: 'mcq:14:1keg51r', ref: 'L14 p.20', lvl: 2 }),
    M(14, 'OS support', 'Which are ways for an OS to support SSDs well?', [
      'Run defragmentation on the SSD more often',
      'Send TRIM when data is deleted',
      'Align file system partitions with the SSD layout',
      'Use a flash-aware file system such as F2FS',
    ], 'bcd', 'Defragmentation should be turned off for SSDs. A simpler I/O scheduler is also suggested.', { id: 'mcq:14:vjq4n0', ref: 'L14 p.31', lvl: 1 }),
    M(14, 'FTL', 'A page-mapped SSD has 4 pages per block. The map is: logical 0->PPN 0, 1->1, 2->2, 8->3, 4->4, 5->5; PPN 6 onward are free. The host now writes logical page 2, and the FTL uses the next free page. Which statements are correct?', [
      'The new data is programmed into PPN 2',
      'Logical page 2 now maps to PPN 6',
      'PPN 2 is marked invalid',
      'The block containing PPN 2 must be erased before this write can finish',
    ], 'bc', 'The update goes to a free page (PPN 6), the map entry changes and the old PPN 2 is only invalidated; no erase is needed to complete the write.', { id: 'mcq:14:1u7zapg', ref: 'L14 p.30', lvl: 2 }),
    M(14, 'SSD summary', 'Which are drawbacks of NAND flash that software has to cope with?', [
      'It loses its contents when power is turned off',
      'It cannot update data in place',
      'Program and erase operations are slow compared with reads',
      'It has a limited lifetime',
    ], 'bcd', 'NAND flash is non-volatile; that is one of its strengths.', { id: 'mcq:14:1gkzmjn', ref: 'L14 p.32', lvl: 1 }),
    M(14, 'FTL', 'A page-mapped SSD has 4 pages per block. Logical pages 0, 1, 2, 8, 4, 5 occupy PPN 0-5 in that order and PPN 6 onward are free. The host writes logical pages 5, 5 and 9, each going to the next free page, with no erase in between. Which statements are correct afterwards?', [
      'PPN 5 and PPN 6 are both invalid',
      'Block 1 (PPN 4-7) can be erased right away without copying any page elsewhere',
      'Logical page 5 maps to PPN 7',
      'Logical page 9 was placed in block 1',
    ], 'ac', 'Writes go to PPN 6, 7, 8: PPN 5 then 6 become invalid and map[5] = 7. Logical page 9 lands in PPN 8 (block 2). Block 1 still holds valid data in PPN 4 and 7.', { id: 'mcq:14:81p1wl', ref: 'L14 p.30', lvl: 3 }),

    /* ---------- calculation ---------- */
    N(14, 'HDD performance', 'One random 8 KB read: average seek 5 ms, 6,000 RPM, transfer rate 100 MB/s (1 KB = 1000 B, 1 MB = 10^6 B). What is T_I/O in ms?', 10.08, 'T_rot = 60/6000/2 = 5 ms. T_transfer = 8000 / 10^8 s = 0.08 ms. T = 5 + 5 + 0.08 = 10.08 ms.', { id: 'calc:14:188stpg', unit: 'ms', tol: 0.001, ref: 'L14 p.11-12', lvl: 2 }),
    N(14, 'HDD performance', 'Each random 4 KB request on a disk takes 8 ms in total (1 KB = 1000 B, 1 MB = 10^6 B). What is the throughput in MB/s?', 0.5, 'R = Size / T = 4000 B / 0.008 s = 500,000 B/s = 0.5 MB/s.', { id: 'calc:14:1u7h81w', ref: 'L14 p.12', lvl: 2 }),
    N(14, 'HDD performance', 'A disk has average seek 5 ms, average rotational delay 5 ms and transfer rate 100 MB/s. A 4 MB contiguous region is read sequentially with only one seek and one rotational delay. How long does it take in ms? (1 MB = 10^6 B)', 50, 'Transfer = 4 / 100 s = 40 ms; total = 5 + 5 + 40 = 50 ms. Read as 1000 random 4 KB requests it would cost about 10 ms each, roughly 10 s.', { id: 'calc:14:1osskby', unit: 'ms', ref: 'L14 p.12', lvl: 3 }),
    N(14, 'NAND', 'A NAND flash has 4 KB pages and 64 pages per block. How many KB does one erase operation clear?', 256, 'Erase unit = one block = 64 x 4 KB = 256 KB.', { id: 'calc:14:1sr4g5v', unit: 'KB', ref: 'L14 p.22', lvl: 1 }),
    N(14, 'NAND types', 'A TLC cell stores 3 bits. How many voltage reference points are needed to tell all of its states apart?', 7, '3 bits give 2^3 = 8 states, separated by 8 - 1 = 7 reference points (SLC needs 1, MLC needs 3).', { id: 'calc:14:onqtxz', ref: 'L14 p.17', lvl: 2 }),
    N(14, 'FTL', 'Physical pages are numbered consecutively from 0 and each flash block holds 4 pages. Which physical block number contains PPN 14?', 3, 'PBN = floor(14 / 4) = 3 (block 3 holds PPN 12-15).', { id: 'calc:14:9cnjl7', ref: 'L14 p.26', lvl: 1 }),
    N(14, 'HDD performance', 'A disk has average seek 4 ms, spins at 15,000 RPM and transfers 125 MB/s (1 KB = 1000 B, 1 MB = 10^6 B). How many seconds does it take to read 500 blocks of 4 KB scattered at random, served one at a time?', 3.016, 'T_rot = 60/15000/2 = 2 ms. T_transfer = 4 KB / 125 MB/s = 0.032 ms. One read = 6.032 ms; 500 reads = 3016 ms = 3.016 s.', { id: 'calc:14:1oknojv', unit: 's', tol: 0.005, ref: 'L14 p.12', lvl: 3 }),
  ]);
})();

/* review follow-up: MEDIUM coverage gaps */
(function () {
  const { C, TF, M } = QZ.mk;
  QZ.add([
    C(14, 'hdd performance', 'The part of an HDD access spent moving data from the platter surface into the disk controller and sending it back to the host is the {{transfer|data transfer}} time.', { id: 'cloze:14:h7vs1c', ref: 'L14 p.11', lvl: 1 }),
  ]);
})();
