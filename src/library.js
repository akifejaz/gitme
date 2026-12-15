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

export const articles = [
    [
        'Nov 2026',
        'ThreadX on RISC-V',
        'OCX Webinar Week',
        'https://www.eclipse.org/lists/oniro-dev/msg00314.html',
        'Talks',
        'Eclipse Foundation webinar programme, 4 November.',
    ],
    [
        'Sep 2026',
        'Why is your LLM confidently wrong about RISC-V?',
        'Medium',
        links.specArticle,
        'Essays',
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
        'Essays',
        'Four pull requests, a serial cable and two parts of the same manual that disagree.',
    ],
    [
        'Jul 2026',
        'Beyond the basics of ThreadX on RISC-V',
        'Eclipse Foundation',
        links.threadArticle,
        'Essays',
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
        'Nov 2025',
        'Benchmarking the Milk-V Megrez',
        'Cloud-V',
        cloud + 'benchmarking-milk-v-megrez-28',
        'Benchmarks',
    ],
    ['Aug 2025', 'Why are there so many Linux distributions?', 'Medium', links.distros, 'Essays'],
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
    ['Aug 2025', 'Three ways to run GPT-OSS-20B locally', 'Medium', links.localModel, 'Essays'],
    ['Aug 2025', 'The geometry behind machine learning', 'Medium', links.geometry, 'Essays'],
    [
        'May 2025',
        'Detecting network faults in IoT traffic with machine learning',
        'Spectrum of Emerging Sciences',
        links.journal,
        'Research',
        'Journal article with Nasir Ayub and Bilal Hassan.',
    ],
    ['Aug 2023', 'Ten ways to get more out of ChatGPT', 'Medium', links.chatTips, 'Essays'],
    [
        'Apr 2023',
        'AI accelerator design for RISC-V',
        'ITU Lahore',
        links.thesis,
        'Research',
        'Final-year project with Muhammad Mobeen Faryad and Muhammad Muzamil.',
    ],
    ['Nov 2022', 'IoT security in the supply chain', 'ResearchGate', links.supplyChain, 'Research'],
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
        'Schematic parser',
        'Electronics',
        'A small Python tool for turning the components and connections in Altium schematic files into JSON. It works across multiple sheets.',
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

export const pages = {
    '/': [
        'Akif Ejaz',
        'Akif Ejaz is a systems and firmware engineer in Lahore, Pakistan. His writing and open-source projects cover embedded systems, RISC-V, Linux, and AI.',
    ],
    '/writing/': [
        'Writing & talks',
        'My essays, board benchmarks, research papers and talks on RISC-V, Linux, real-time systems and AI.',
    ],
    '/projects/': [
        'Projects',
        'From Eclipse Atesor, ThreadX, seL4 and Cloud-V to video tools, schematics and sliding puzzles.',
    ],
    '/about/': [
        'About me',
        'What I’m working on at 10xEngineers, what I write about, the things I build outside work, and how I got into systems engineering.',
    ],
    '/profile/': ['Contributions', 'My public pull requests and issues across open source projects.'],
    '/play/': [
        'The 15 puzzle',
        'Slide fifteen numbered tiles into order. A small, playable companion to my puzzle solver.',
    ],
}
export function routeFor(path) {
    const key = '/' + path.split('/').filter(Boolean).join('/') + '/'
    return Object.hasOwn(pages, key) ? key : '/'
}
