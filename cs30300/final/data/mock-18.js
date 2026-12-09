/* Lecture 18 mock-exam short answers */
(function () {
  const { S } = QZ.mk;
  QZ.add([
    S(18, 'understanding', 'The lecture says there are two ways to understand an OS topic such as protection. Name them and give one question for each.', 'High-level: properties, guarantees and design thinking, e.g. what is the goal of protection and what is the model/API. Low-level: details and implementation strategy, e.g. how to use the hardware mechanism, what hardware does versus software, how to separate software layers.', ['High-level: goal, model/API, efficient mechanisms', 'Low-level: hardware mechanism, hw/sw split, layering', 'Both levels are needed'], { ref: 'L18 p.4', lvl: 1 }),
    S(18, 'virtualization', 'What does "de-privilege the OS" mean, and what takes the kernel mode role?', 'The guest OS is moved from kernel mode to user mode (so apps and OS both run in user mode). A virtual machine monitor (hypervisor) runs in kernel mode beneath it.', ['OS runs in user mode', 'VMM/hypervisor in kernel mode', 'Several OSes can share the machine'], { ref: 'L18 p.6-7', lvl: 1 }),
    S(18, 'virtualization', 'Compare the key roles of an OS and of a hypervisor.', 'An OS provides abstractions and APIs to applications, multiplexes hardware among them, and protects and isolates applications from the OS and from each other. A hypervisor does the same for operating systems: it provides an abstraction of hardware to each OS, multiplexes the hardware and isolates one OS from another.', ['OS serves applications, hypervisor serves operating systems', 'Both provide abstraction and multiplex hardware', 'Both protect and isolate (OSes from each other, for the hypervisor)'], { ref: 'L18 p.5, p.8', lvl: 2 }),
  ]);
})();
