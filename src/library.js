import * as links from '../userConfig.js'

const cloud = 'https://cloud-v.co/blog/risc-v-1/'
const git = 'https://github.com/'
const mine = links.person.github + '/'
const eu = 'https://cfp.riscv-europe.org/eu-summit-2026/talk/'
export const atesor = 'https://eclipse.dev/atesor/'
export const lead = 'https://projects.eclipse.org/projects/openhw.atesor/who'
export const committer = 'https://projects.eclipse.org/projects/iot.threadx/CM/akifejaz'
export const sel4 = 'https://docs.sel4.systems/Hardware/bananapi-f3.html'
export const kernel = git + 'torvalds/linux/commit/28d21dfcea0121afec04451733a6c553fd319c8e'
export const suite = git + 'eclipse-threadx/threadx/pull/717'
export const source = mine + '15_puzzle'

export const ocxVideo = 'https://www.youtube.com/watch?v=ZV9wHRVASLM'
export const ocxSchedule = 'https://ocxconf.org/webinar-week/'

export const articles = [
    [
        'Nov 2026',
        'Beyond the Basics: Elevating Eclipse ThreadX to a First-Class RTOS for RISC-V',
        'OCX Webinar Week',
        ocxVideo,
        'Talks',
        'My 4 November webinar on sharing one ThreadX codebase across RV32 and RV64, moving from QEMU to hardware, and testing on real boards.',
    ],
    [
        'Sep 2026',
        'Why is your LLM confidently wrong about RISC-V?',
        'Medium',
        links.specArticle,
        'Articles',
        'When an answer sounds right, ask for the chapter and the exact version of the spec.',
    ],
    [
        'Aug 2026',
        'A proposal for testing ThreadX on real boards',
        'ThreadX mailing list',
        'https://www.eclipse.org/lists/threadx-dev/msg00096.html',
        'Notes',
        'How a GitHub check could run on a board in the Cloud-V lab and report back.',
    ],
    [
        'Jul 2026',
        'Porting seL4 to the Banana Pi BPI-F3',
        'Medium',
        links.boardArticle,
        'Articles',
        'Four pull requests, a serial cable and two parts of the same manual that disagree.',
    ],
    [
        'Jul 2026',
        'Beyond the basics of ThreadX on RISC-V',
        'Eclipse Foundation',
        links.threadArticle,
        'Articles',
        'What it took to rework the RISC-V ports. Written with Frédéric Desbiens.',
    ],
    [
        'Jun 2026',
        'A fresh look at RISC-V support in Eclipse ThreadX',
        'RISC-V Summit Europe',
        eu + 'RGDVRL/',
        'Talks',
        'Poster session with Frédéric Desbiens in Bologna.',
        links.threadPaper,
    ],
    [
        'Jun 2026',
        'ATESOR and autonomous RISC-V software porting',
        'RISC-V Summit Europe',
        eu + 'DMVSJ8/',
        'Talks',
        'The poster session in Bologna. The accompanying paper is with Bilal Zafar.',
        links.atesorPaper,
    ],
    [
        'Apr 2026',
        'Beyond the Basics: Elevating Eclipse ThreadX to a First-Class RTOS for RISC-V',
        'RISC-V Summit Europe · Conference paper',
        links.threadPaper,
        'Research',
        'How the RV32 and RV64 ports handle interrupts, context switches, and timers.',
    ],
    [
        'Mar 2026',
        'ATESOR: A Multi-Stage LLM-based Framework for Autonomous RISC-V Software Porting',
        'RISC-V Summit Europe · Conference paper',
        links.atesorPaper,
        'Research',
        'With Bilal Zafar. A framework for building and testing software packages on RISC-V.',
    ],
    [
        'Nov 2025',
        'Benchmarking the Milk-V Megrez',
        'Cloud-V',
        cloud + 'benchmarking-milk-v-megrez-28',
        'Benchmarks',
    ],
    ['Aug 2025', 'Why are there so many Linux distributions?', 'Medium', links.distros, 'Articles'],
    [
        'Aug 2025',
        'RISC-V boards compared with SPEC CPU 2017',
        'Cloud-V',
        cloud + 'benchmarking-riscv-sbcs-with-spec-2017-singlemulti-core-29',
        'Benchmarks',
    ],
    [
        'Aug 2025',
        'RISC-V boards compared with UnixBench',
        'Cloud-V',
        cloud + 'benchmarking-riscv-sbcs-with-unixbench-singlemulti-core-30',
        'Benchmarks',
    ],
    [
        'Aug 2025',
        'RISC-V boards compared with CoreMark',
        'Cloud-V',
        cloud + 'benchmarking-riscv-sbcs-with-coremark-singlemulti-core-31',
        'Benchmarks',
    ],
    [
        'Aug 2025',
        'RISC-V boards compared with Phoronix Test Suite',
        'Cloud-V',
        cloud + 'benchmarking-riscv-sbcs-with-phoronix-test-suite-singlemulti-core-32',
        'Benchmarks',
    ],
    [
        'Aug 2025',
        'RISC-V boards compared with Geekbench 6',
        'Cloud-V',
        cloud + 'benchmarking-riscv-sbcs-with-geekbench-6-singlemulti-core-33',
        'Benchmarks',
    ],
    ['Aug 2025', 'Three ways to run GPT-OSS-20B locally', 'Medium', links.localModel, 'Articles'],
    ['Aug 2025', 'The geometry behind machine learning', 'Medium', links.geometry, 'Articles'],
    [
        'May 2025',
        'An Efficient Machine Learning and Deep Learning Based Deep Packet Security Framework for Detection of Computing Network Faults in the IoTs',
        'Spectrum of Emerging Sciences',
        links.journal,
        'Research',
        'A study of machine learning methods for detecting network faults in IoT traffic.',
    ],
    ['Aug 2023', 'Ten ways to get more out of ChatGPT', 'Medium', links.chatTips, 'Articles'],
    [
        'Apr 2023',
        'AI Accelerator Design for RISC-V',
        'ITU Lahore · Thesis',
        links.thesis,
        'Research',
        'Final-year project with Muhammad Mobeen Faryad and Muhammad Muzamil.',
    ],
    ['Nov 2022', 'IoT Security in Supply Chain', 'ResearchGate', links.supplyChain, 'Research'],
].map(([date, title, channel, href, category, summary, paper]) => ({
    date,
    title,
    channel,
    href,
    category,
    summary,
    paper,
}))

export const projects = [
    [
        'atesor',
        'Eclipse Atesor',
        'Software porting',
        'How much of a software port can you repeat without asking an AI model twice? I lead Atesor, which builds and tests Linux packages for RISC-V and saves working build recipes for the next run.',
        atesor,
        'Explore Atesor',
        git + 'eclipse-atesor/atesor',
        'Source',
    ],
    [
        'threadx',
        'Eclipse ThreadX',
        'Real-time systems',
        'I work on the 32-bit and 64-bit RISC-V ports as a committer. I added regression tests to CI so both ports get exercised in QEMU when the code changes.',
        suite,
        'See the change',
        committer,
        'Project role',
    ],
    [
        'sel4',
        'seL4 on Banana Pi',
        'Board bring-up',
        'I brought the seL4 microkernel up on the BPI-F3 at 10xEngineers. The port spans the device tree, boot image, serial console and timer drivers. The board reported 122 tests passed and 42 disabled.',
        git + 'seL4/seL4/pull/1535',
        'Kernel patch',
        links.boardArticle,
        'Porting notes',
    ],
    [
        'cloud',
        'Cloud-V',
        'Hardware labs',
        'I help maintain a lab where developers can run builds and tests on RISC-V hardware. I also benchmarked boards from SiFive, StarFive and SpacemiT and published the scripts and results.',
        'https://cloud-v.co/risc-v-comparison',
        'Compare boards',
        mine + 'riscv-benchmarks',
        'Scripts',
    ],
    [
        'linux',
        'Linux kernel',
        'Device drivers',
        'One of my smallest patches removes a call in the Cadence QSPI driver. The power management code was already updating the timestamp, so the driver was doing the same job twice.',
        kernel,
        'Read the diff',
    ],
    [
        'spike',
        'Spike',
        'Instruction set simulation',
        'A single-precision result on RV64 was coming back with the wrong upper 32 bits. I fixed the sign extension in Spike and contributed three other instruction fixes that month.',
        git + 'riscv-software-src/riscv-isa-sim/pull/2391',
        'See the fix',
        git + 'riscv-software-src/riscv-isa-sim/pulls?q=is%3Apr+author%3Aakifejaz+is%3Amerged',
        'All patches',
    ],
    [
        'spec',
        'riscv-spec',
        'Developer tools',
        'I built a skill that checks RISC-V questions against the ratified manuals and the Unified Database. It points back to the section that supports the answer.',
        mine + 'riscv-all-skill',
        'Source',
        links.specArticle,
        'Why I made it',
    ],
    [
        'qemu',
        'RISC-V Ubuntu in QEMU',
        'Emulation & CI',
        'I packaged an Ubuntu RISC-V virtual machine in Docker so a GitHub Actions job can run and test RISC-V software without a physical board.',
        mine + 'riscv-ubuntu',
        'Source',
    ],
    [
        'verify',
        'Hardware testbenches',
        'Hardware verification',
        'Python testbenches for convolution and matrix multiplication units. The scripts generate inputs and expected outputs to check the hardware results.',
        mine + 'HwVerification',
        'Source',
    ],
    [
        'cpu',
        '16-bit RISC processor',
        'Verilog',
        'A processor design exercise from Verilog Week at ITU. The design has eight registers, a 16-bit program counter and a small instruction set.',
        mine + 'riscV-processor',
        'Source',
    ],
    [
        'assembler',
        'MIPS assembler',
        'Assembly',
        'An early Python project that translates a subset of MIPS assembly into binary and hexadecimal instructions for instruction memory.',
        mine + 'mimps_asmbler',
        'Source',
    ],
    [
        'crux',
        'Crux',
        'Video tools',
        'A C++ tool that reads the most-replayed parts of a YouTube video and cuts them into vertical clips. The command line and the dashboard both run locally.',
        mine + 'crux',
        'Source',
    ],
    [
        'studio',
        'CognitionSync',
        'Studio work',
        'I added a product directory to the studio’s website. You can also follow the status of its products on an independent uptime monitor.',
        'https://cognitionsync.com/',
        'Studio',
        git + 'cognitionsync/uptime',
        'Monitor',
    ],
    [
        'schdoc',
        'Altium schematic parser',
        'Electronics',
        'I reverse-engineered Altium’s .SchDoc format and wrote a Python parser. It groups connected wires, resolves pin positions, and exports components and named nets from multiple sheets as JSON.',
        mine + 'schdoc-parser',
        'Source',
    ],
    [
        'uplit',
        'Uplit (UpCraft)',
        'Browser extension',
        'A browser extension for narrowing down Upwork listings by posting age, budget and client history. The filters run directly in the page.',
        mine + 'docs-upcraft',
        'Project',
    ],
    [
        'conv',
        'Convolution in hardware',
        'SystemVerilog',
        'An early FPGA project. Feed a 64 × 64 matrix through a 3 × 3 kernel and get a 62 × 62 result. I used Python to generate the input and SystemVerilog for the hardware.',
        mine + 'HWConv2D',
        'Source',
    ],
    [
        'puzzle',
        'The 15 puzzle',
        'Algorithms',
        'I wrote a solver for this sliding puzzle. On this site you get the other half of the problem, a board you can solve yourself.',
        '/play/',
        'Play a round',
        source,
        'Solver',
    ],
].map(([id, title, category, summary, href, label, extra, extraLabel]) => ({
    id,
    title,
    category,
    summary,
    href,
    label,
    extra,
    extraLabel,
}))

// Keep the homepage, directory and assistant in sync by referring to stable project IDs.
function selectProjects(ids) {
    return ids.map((id) => projects.find((item) => item.id === id))
}

export const currentWork = selectProjects(['threadx', 'atesor', 'cloud'])
export const featuredPersonal = selectProjects(['spec', 'schdoc', 'qemu', 'verify'])
const contributions = selectProjects(['sel4', 'linux', 'spike'])
export const personalProjects = [
    ...featuredPersonal,
    ...projects.filter((item) => ![...currentWork, ...contributions, ...featuredPersonal].includes(item)),
]
export const projectGroups = [
    ['systems', 'Currently working on', currentWork],
    ['experiments', 'Personal & side projects', personalProjects],
    ['upstream', 'Upstream contributions', contributions],
]

// The selection is editorial. Reuse the canonical upstream URLs from the project directory.
const projectLink = (id) => projects.find((project) => project.id === id).href

export const patches = [
    ['seL4', 'Port the kernel to the Banana Pi BPI-F3', projectLink('sel4')],
    ['seL4', 'Add serial and timer drivers for the BPI-F3', git + 'seL4/util_libs/pull/202'],
    ['ThreadX', 'Run RV32 and RV64 regression tests in QEMU', suite],
    ['ThreadX', 'Add the 32-bit RISC-V port', git + 'eclipse-threadx/threadx/pull/490'],
    ['Spike', 'Fix sign extension of single-precision results on RV64', projectLink('spike')],
    ['Linux', 'Drop a redundant PM timestamp update in Cadence QSPI', kernel],
].map(([project, title, href]) => {
    const id = href.split('/').pop()
    const ref = href.includes('/commit/') ? id.slice(0, 12) : '#' + id
    return { project, title, href, ref }
})

// Label, page description, and preferred search title.
export const pages = {
    '/': [
        'Akif Ejaz',
        'Akif Ejaz is a systems and firmware engineer in Lahore, Pakistan. He writes about RISC-V, real-time operating systems and running AI on everyday hardware.',
        'Akif Ejaz · Senior Systems & Firmware Engineer',
    ],
    '/writing/': [
        'Writing & talks',
        'Articles, talks, research papers and benchmark results by Akif Ejaz on RISC-V, operating systems, embedded software and AI.',
        'Writing & Talks · Akif Ejaz',
    ],
    '/writing/articles/': [
        'Articles',
        'Articles by Akif Ejaz on porting seL4, running ThreadX on RISC-V, understanding Linux distributions and working with local AI models.',
        'Articles on RISC-V, Linux & AI · Akif Ejaz',
    ],
    '/writing/notes/': [
        'Notes',
        'Engineering notes by Akif Ejaz, including a proposal to run Eclipse ThreadX tests on physical RISC-V boards through Cloud-V.',
        'Engineering Notes · Akif Ejaz',
    ],
    '/writing/talks/': [
        'Talks',
        'Watch Akif Ejaz’s OCX webinar on Eclipse ThreadX for RISC-V and explore his RISC-V Summit Europe sessions on ThreadX and Eclipse Atesor.',
        'RISC-V Talks & Webinars · Akif Ejaz',
    ],
    '/writing/benchmarks/': [
        'Benchmarks',
        'RISC-V board benchmarks by Akif Ejaz, including the Milk-V Megrez and comparisons using SPEC CPU 2017, CoreMark, UnixBench and Geekbench.',
        'RISC-V Board Benchmarks · Akif Ejaz',
    ],
    '/writing/research/': [
        'Research',
        'Research papers and a thesis by Akif Ejaz and collaborators on RISC-V, real-time operating systems, AI accelerators and IoT security.',
        'Research Papers & Thesis · Akif Ejaz',
    ],
    '/projects/': [
        'Projects',
        'Explore Akif Ejaz’s work on Eclipse ThreadX, Eclipse Atesor and Cloud-V, along with personal projects and contributions to seL4, Linux and Spike.',
        'Systems & Embedded Software Projects · Akif Ejaz',
    ],
    '/about/': [
        'About me',
        'Akif Ejaz is a Senior Engineer at 10xEngineers in Lahore. He maintains RISC-V ports of Eclipse ThreadX and leads Eclipse Atesor. Read about his work and background.',
        'About Akif Ejaz · Systems & Firmware Engineer',
    ],
    '/profile/': [
        'Contributions',
        'Browse Akif Ejaz’s public GitHub pull requests and issues. Filter by project, search the changes and see which patches were merged.',
        'Open Source Contributions · Akif Ejaz',
    ],
    '/play/': [
        'The 15 puzzle',
        'Play the sliding 15 puzzle in your browser. Arrange the tiles in order, shuffle the board or explore Akif Ejaz’s solver on GitHub.',
        'Play the 15 Puzzle · Akif Ejaz',
    ],
}

export const writingPaths = Object.keys(pages).filter((path) => path.startsWith('/writing/'))
export const writingCategory = (path) => path === '/writing/' ? 'All' : pages[path][0]

export function routeFor(path) {
    const clean = path.replace(/\/index\.html$/, '/').replace(/\/?$/, '/')
    if (clean === '/home/' || clean === '/gitme/') return '/'
    return Object.hasOwn(pages, clean) ? clean : null
}
