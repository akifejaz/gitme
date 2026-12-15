import React from 'react'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import { person } from '../../userConfig.js'
import { articles, currentWork, featuredPersonal, lead, committer } from '../library.js'

const descriptions = {
    threadx: 'Maintaining the RV32 and RV64 ports and their regression tests',
    atesor: 'Leading an effort to automate Linux package porting to RISC-V',
    cloud: 'Giving developers remote access to RISC-V hardware for builds and tests',
    spec: 'Checking RISC-V answers against the manuals, down to the section',
    qemu: 'Running RISC-V software in GitHub Actions without a physical board',
    verify: 'Generating test cases for convolution and matrix multiplication hardware',
    schdoc: 'Tracing pin connections across Altium schematic sheets',
}

function ProjectList({ items }) {
    return (
        <ul className="projectIndex">
            {items.map(({ id, title }) => (
                <li key={id}>
                    <a href={'/projects/#' + id}>{title}</a>
                    <span>{descriptions[id]}</span>
                </li>
            ))}
        </ul>
    )
}

export default function HomePage() {
    return (
        <div className="homeIndex">
            <section id="about" className="biography" aria-labelledby="bio-title">
                <h2 id="bio-title">bio</h2>
                <p>
                    Akif Ejaz is a systems and firmware engineer in Lahore, Pakistan. He’s interested in
                    computer architecture, operating systems, and what it takes to run AI models on everyday
                    hardware. He’s currently a Senior Engineer at <a href="https://10xengineers.ai/">10xEngineers</a>.
                    At the Eclipse Foundation, he maintains the <span className="architecture">RISC-V</span> ports of{' '}
                    <a href={committer}>Eclipse ThreadX</a>{' '}
                    and is the project lead for <a href={lead}>Eclipse Atesor</a>. He loves contributing to
                    open source and writing about{' '}
                    <span className="bioEnd">
                        what he learns.{' '}
                        <a className="readMore" href="/about/" aria-label="read more about Akif">read more <ArrowRight aria-hidden="true" /></a>
                    </span>
                </p>
                <div className="bioLinks">
                    <a className="reachOut" href={'mailto:' + person.email}><Mail aria-hidden="true" />Reach out</a>
                    <a href={person.linkedin}><Linkedin aria-hidden="true" />LinkedIn</a>
                    <a href={person.github}><Github aria-hidden="true" />GitHub</a>
                </div>
            </section>
            <section id="blogs" aria-labelledby="writing-title">
                <div className="indexHeading">
                    <h2 id="writing-title">writing &amp; talks</h2>
                    <a href="/writing/">Full archive</a>
                </div>
                <ul className="entries publications">
                    {articles.slice(0, 6).map(({ date, title, channel, href }) => (
                        <li key={href}>
                            <a href={href}>
                                <span className="date">{date}</span>
                                <span className="subject">{title}</span>
                                <span className="venue">{channel}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
            <section id="projects" aria-labelledby="projects-title">
                <div className="indexHeading">
                    <h2 id="projects-title">currently working on</h2>
                </div>
                <ProjectList items={currentWork} />
            </section>
            <section id="personal" aria-labelledby="personal-title">
                <div className="indexHeading">
                    <h2 id="personal-title">personal projects</h2>
                    <a href="/projects/#experiments">All side projects</a>
                </div>
                <ProjectList items={featuredPersonal} />
            </section>
        </div>
    )
}
