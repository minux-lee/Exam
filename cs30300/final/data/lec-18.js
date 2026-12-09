/* Lecture 18: concluding remark */
(function () {
  const { C, TF, M } = QZ.mk;
  QZ.add([
    C(18, 'understanding', 'The lecture says OS should be understood at two levels: the {{high-level|high level}} view of properties and guarantees, and the {{low-level|low level}} view of details and implementation strategy.', { ref: 'L18 p.4', lvl: 1 }),
    C(18, 'understanding', 'A low-level question about protection is which part is done by {{hardware}} and which part is done by software.', { ref: 'L18 p.4', lvl: 1 }),
    C(18, 'roles', 'The key roles of an OS are to design {{abstractions|abstraction}} for using hardware, to provide protection and isolation, and to {{share|multiplex}} resources.', { ref: 'L18 p.5', lvl: 1 }),
    C(18, 'virtualization', 'In trap-and-emulate virtualization, the guest OS is {{de-privileged|deprivileged|de-privilege|deprivilege}}: it runs in user mode instead of kernel mode.', { ref: 'L18 p.6-7', lvl: 1 }),
    C(18, 'virtualization', 'With virtualization, the layer running in kernel mode below the operating systems is the {{virtual machine monitor|VMM|hypervisor}}.', { ref: 'L18 p.7', lvl: 1 }),
    C(18, 'virtualization', 'A hypervisor provides to an operating system what an OS provides to an {{application|applications}}: abstraction, resource sharing, protection and isolation.', { ref: 'L18 p.8', lvl: 2 }),
    C(18, 'experiment', 'In the 1 MB mmap experiment, the second memset was much faster than the first (112 usec vs 1389 usec). The slide gives the lesson from computer architecture: CPU {{cache}} locality.', { ref: 'L18 p.2', lvl: 2 }),

    TF(18, 'understanding', 'The lecture treats high-level design thinking and low-level implementation knowledge as two separate topics that never need to be connected.', false, 'The figure connects them with arrows in both directions: both levels are needed.', { ref: 'L18 p.4', lvl: 1 }),
    TF(18, 'roles', 'Protecting the OS from buggy or malicious applications is part of the OS role of protection and isolation.', true, 'Protection and isolation also covers isolating applications from each other.', { ref: 'L18 p.5', lvl: 1 }),
    TF(18, 'roles', 'Multiplexing hardware resources between applications belongs to the sharing role of the OS.', true, 'Sharing resources means multiplexing hardware resources.', { ref: 'L18 p.5', lvl: 1 }),
    TF(18, 'virtualization', 'In virtualization with de-privileged OS, both the applications and the guest OS run in user mode.', true, 'Only the virtual machine monitor stays in kernel mode.', { ref: 'L18 p.7', lvl: 1 }),
    TF(18, 'virtualization', 'In virtualization the guest OS still runs in kernel mode alongside the VMM, so that it can execute privileged instructions directly.', false, 'The OS is de-privileged to user mode.', { ref: 'L18 p.6-7', lvl: 1 }),
    TF(18, 'experiment', 'In the 1 GB experiment the gap between the first and second memset was relatively larger than in the 1 MB experiment.', false, 'About 12x for 1 MB (1389 vs 112 usec) but only about 1.9x for 1 GB (296.62 vs 155.95 msec).', { ref: 'L18 p.2-3', lvl: 2 }),

    M(18, 'virtualization', 'Which statements about a hypervisor (VMM) are correct?', ['It runs in kernel mode', 'Guest operating systems run in user mode', 'It multiplexes hardware among operating systems', 'It isolates one operating system from another', 'It runs in user mode above the guest operating systems'], 'abcd', 'Hypervisor is below the OSes in kernel mode, performing for them the roles an OS performs for applications.', { ref: 'L18 p.6-8', lvl: 2 }),
    M(18, 'understanding', 'Which are low-level questions in the framework of the lecture?', ['How to use a hardware mechanism?', 'What is the goal of protection?', 'What part is done by hardware and what by software?', 'How to separate software layers?', 'What is the protection model/API?'], 'acd', 'Goal and model/API are high-level design thinking.', { ref: 'L18 p.4', lvl: 1 }),
  ]);
})();
