import React from 'react'
import { ArrowUpRight, Download, CalendarDays } from 'lucide-react'
import { person, credentials, boardArticle, thesis } from '../../userConfig.js'
import { lead, committer, sel4, kernel, suite, source } from '../library.js'
import Puzzle from '../components/Puzzle.jsx'

export function About() {
    return (
        <div className="inner about" id="about">
            <div className="aboutIntro">
                <div>
                    <h1>About me</h1>
                    <p className="intro">
                        I’m Akif Ejaz, a systems and firmware engineer based in Lahore, Pakistan.
                    </p>
                </div>
                <img src="/akif.jpg" width="323" height="323" alt="Akif Ejaz" />
            </div>
            <div className="prose">
                <p>
                    Here’s what the end of a port looks like. This line came over a serial cable from a Banana
                    Pi on my desk.
                </p>
                <blockquote>
                    <code>Test suite passed. 122 tests passed. 42 tests disabled.</code>
                </blockquote>
                <p>
                    Getting there meant sorting out the boot image, writing drivers, and figuring out which of
                    two conflicting descriptions in the chip manual to trust. I wrote up{' '}
                    <a href={boardArticle}>the story of that port</a>.
                </p>
                <p>
                    I work at <a href="https://10xengineers.ai/">10xEngineers</a>, where I spend my time on
                    RISC-V. I lead <a href={lead}>Eclipse Atesor</a>, a project that automates software
                    porting, and I’m a <a href={committer}>committer on Eclipse ThreadX</a>. I also help
                    maintain <a href={sel4}>seL4 support for the BPI-F3</a> with the team at 10xEngineers.
                </p>
                <p>
                    I like leaving a trail the next person can follow. Sometimes that’s a{' '}
                    <a href={suite}>regression test</a>. Sometimes it’s a{' '}
                    <a href="https://github.com/akifejaz/riscv-benchmarks">script to reproduce a benchmark</a>
                    . And sometimes it’s a <a href={kernel}>patch that deletes a line</a>.
                </p>
            </div>
            <section id="experience">
                <h2>How I got here</h2>
                <div className="era">
                    <small>Mar 2025 to now</small>
                    <div>
                        <h3>10xEngineers</h3>
                        <p>
                            Senior Engineer. RISC-V ports, firmware and the Cloud-V lab, where other
                            developers can test on real hardware.
                        </p>
                    </div>
                </div>
                <div className="era">
                    <small>Mar 2023 to Feb 2025</small>
                    <div>
                        <h3>Xcelerium</h3>
                        <p>
                            Software Engineer II. I worked on Zephyr and FreeRTOS board support and led the
                            effort to boot Linux 6.10 on the Hydra simulator and scalar core.
                        </p>
                    </div>
                </div>
                <div className="era" id="education">
                    <small>2019 to 2023</small>
                    <div>
                        <h3>Information Technology University, Lahore</h3>
                        <p>
                            BS in Computer Engineering, 3.76/4.00. My teammates and I worked on an{' '}
                            <a href={thesis}>AI accelerator for RISC-V</a> for our final-year project.
                        </p>
                    </div>
                </div>
                <div className="links">
                    <a className="textLink" href={person.cv}>
                        <Download /> View CV (PDF)
                    </a>
                    <a className="textLink" href="/profile/">
                        Contributions <ArrowUpRight />
                    </a>
                </div>
            </section>
            <section id="skills">
                <h2>Tools I use</h2>
                <p>
                    C, C++, RISC-V assembly and Python for most of the work. QEMU, JTAG and a serial console
                    for figuring out what happened. SystemVerilog when I’m on the hardware side.
                </p>
                <details id="certifications">
                    <summary>Linux Foundation credentials</summary>
                    {credentials.map(([title, date, href]) => (
                        <a className="cert" key={href} href={href}>
                            <span>{title}</span>
                            <small>{date}</small>
                            <ArrowUpRight />
                        </a>
                    ))}
                </details>
            </section>
            <div className="links">
                <a href={person.medium} className="textLink">
                    Medium <ArrowUpRight />
                </a>
                <a href={person.research} className="textLink">
                    ResearchGate <ArrowUpRight />
                </a>
                <a href="/feed.xml" className="textLink">
                    RSS feed <ArrowUpRight />
                </a>
            </div>
            <section id="contact">
                <h2>Say hello</h2>
                <p>
                    If you’re stuck on a board bring-up, send me the part of the boot log where things get
                    interesting. I’m also open to collaborations.
                </p>
                <div className="links">
                    <a href={'mailto:' + person.email} className="textLink">
                        {person.email}
                        <ArrowUpRight />
                    </a>
                    <a href={person.meetingLink} className="textLink">
                        <CalendarDays /> Book a call
                    </a>
                </div>
            </section>
        </div>
    )
}
export function Play() {
    return (
        <section className="play inner">
            <div>
                <h1>The 15 puzzle</h1>
                <p className="intro">
                    I wrote a <a href={source}>solver</a> for this puzzle. Here’s a version for humans.
                </p>
                <p>
                    Put the tiles in order, left to right and top to bottom, with the gap in the bottom right.
                    Tap a tile next to the gap or use the arrow keys.
                </p>
                <p>The first board takes just four moves. Shuffle for a harder one.</p>
            </div>
            <Puzzle />
        </section>
    )
}
