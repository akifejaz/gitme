import React from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { person, credentials, boardArticle, thesis, threadArticle } from '../../userConfig.js'
import { lead, committer, sel4, suite, source, patches, ocxVideo } from '../library.js'
import Puzzle from '../components/Puzzle.jsx'

export function About() {
    return (
        <div className="inner about" id="about">
            <div className="aboutIntro">
                <div>
                    <h1>About me</h1>
                    <p className="intro">
                        I’m Akif. I live in Lahore, Pakistan, and work as a senior systems and firmware
                        engineer at <a href="https://10xengineers.ai/">10xEngineers</a>.
                    </p>
                    <div className="links">
                        <a href={'mailto:' + person.email}>{person.email}</a>
                        <a href={person.github}>GitHub</a>
                        <a href={person.linkedin}>LinkedIn</a>
                        <a href={person.cv}>CV</a>
                    </div>
                </div>
                <img src="/akif.jpg" width="323" height="323" alt="Akif Ejaz" />
            </div>
            <section className="prose">
                <h2>What I’m working on</h2>
                <p>
                    I spend a lot of time on a problem that sounds simple. If a program already works on
                    one computer, what keeps it from running on another?
                </p>
                <p>
                    I lead <a href={lead}>Eclipse Atesor</a>. We’re building a tool that takes a Linux
                    package, tries to build and test it on RISC-V, and saves the steps that worked. Lately
                    I’ve been working on <a href="https://github.com/eclipse-atesor/atesor/pull/32">reusing
                    those steps</a> the next time we encounter a similar problem.
                </p>
                <p>
                    I’m also a committer on <a href={committer}>Eclipse ThreadX</a>, a real-time operating
                    system for embedded devices. I maintain the RV32 and RV64 ports. We run the{' '}
                    <a href={suite}>regression tests in QEMU</a>, and I’ve been working out how to{' '}
                    <a href="https://www.eclipse.org/lists/threadx-dev/msg00096.html">run them on real boards</a>{' '}
                    in the <a href="/projects/#cloud">Cloud-V lab</a>.
                </p>
            </section>
            <section className="prose">
                <h2>What I like writing about</h2>
                <p>
                    When I ported the <a href={sel4}>seL4 microkernel to the Banana Pi BPI-F3</a>, two parts
                    of the chip manual disagreed. I had to work out which one matched the hardware before I
                    could get the system running. That’s the part of a port I like to{' '}
                    <a href={boardArticle}>write down</a>. The next person reading the manual will have
                    the same question.
                </p>
                <p>
                    In June 2026, Frédéric Desbiens and I presented our ThreadX work at the{' '}
                    <a href="https://cfp.riscv-europe.org/eu-summit-2026/talk/RGDVRL/">RISC-V Summit Europe</a>{' '}
                    in Bologna. We also <a href={threadArticle}>wrote about the changes</a> for the Eclipse
                    Foundation. In November I gave an <a href={ocxVideo}>OCX webinar on ThreadX for RISC-V</a>.
                    The <a href="/writing/">archive</a> includes my other talks, papers, and articles.
                </p>
            </section>
            <section className="prose">
                <h2>Outside work</h2>
                <p>
                    Which pins are connected to this signal? I wanted to answer that question in Python,
                    even when the wiring spans several sheets. I reverse-engineered Altium’s <code>.SchDoc</code>{' '}
                    format and wrote a <a href="/projects/#schdoc">schematic parser</a> that traces those
                    connections and exports them as JSON.
                </p>
                <p>
                    Is <code>mstatus.SD</code> writable on RV64? When I ask a language model a question like
                    that, I want to know where to check its answer. I built{' '}
                    <a href="/projects/#spec">riscv-spec</a> so Claude can point me to the exact section of the
                    RISC-V manual or the register definition in the RISC-V Unified Database.
                </p>
            </section>
            <section className="prose" id="experience">
                <h2>How I got here</h2>
                <p id="education">
                    I studied computer engineering at Information Technology University in Lahore.
                    For our final-year project, my teammates and I designed an{' '}
                    <a href={thesis}>AI accelerator for RISC-V</a>. I graduated in 2023.
                </p>
                <p>
                    At Xcelerium, I worked on board support for Zephyr and FreeRTOS and led the effort
                    to boot Linux 6.10 on the Hydra simulator and scalar core. I joined 10xEngineers
                    in March 2025.
                </p>
            </section>
            <section id="patches" aria-labelledby="patches-title">
                <div className="indexHeading">
                    <h2 id="patches-title">Selected patches</h2>
                    <a href="/profile/">All contributions</a>
                </div>
                <ul className="entries">
                    {patches.map(({ project, title, href, ref }) => (
                        <li key={href}>
                            <a href={href}>
                                <span className="projectName">{project}</span>
                                <span className="subject">{title}</span>
                                <code>{ref}</code>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
            <section id="skills">
                <h2>Tools I use</h2>
                <p>
                    I write firmware and device drivers in C, C++ and RISC-V assembly. I use Python for
                    tests, QEMU and JTAG for debugging, and SystemVerilog for hardware design.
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
            <section id="contact">
                <h2>Say hello</h2>
                <p>
                    If you’re working on a port or trying to reproduce one of my results, I’d be glad
                    to hear how it’s going.
                </p>
                <div className="links">
                    <a href={'mailto:' + person.email}>{person.email}</a>
                    <a href={person.meetingLink}><CalendarDays /> Book a call</a>
                    <a href={person.medium}>Medium</a>
                    <a href={person.research}>ResearchGate</a>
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
