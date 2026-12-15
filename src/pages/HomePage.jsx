import React from 'react'
import { articles, projects } from '../library.js'

const selected = [
    ['threadx', 'A real-time operating system for embedded devices'],
    ['atesor', 'Automating the work of porting Linux packages to RISC-V'],
    ['cloud', 'Remote access to RISC-V hardware for developers'],
    ['crux', 'A local video clipper written in C++'],
    ['puzzle', 'A sliding puzzle, its solver, and a version you can play'],
]

export default function HomePage() {
    return (
        <div className="homeIndex">
            <section id="about" className="biography" aria-labelledby="bio-title">
                <h2 id="bio-title">bio</h2>
                <p>
                    Akif Ejaz is a systems and firmware engineer based in Lahore, Pakistan. He’s interested in
                    what happens between switching on a computer and running its first program. At 10xEngineers,
                    he works to make RISC-V hardware easier to use by porting operating systems and giving
                    developers access to real boards through Cloud-V. He writes about embedded systems,
                    Linux, and AI.
                </p>
                <a className="readMore" href="/about/">Read more about me</a>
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
                    <h2 id="projects-title">projects</h2>
                    <a href="/projects/">All projects</a>
                </div>
                <ul className="projectIndex">
                    {selected.map(([id, description]) => (
                        <li key={id}>
                            <a href={id === 'puzzle' ? '/play/' : '/projects/#' + id}>
                                {projects.find((project) => project.id === id).title}
                            </a>
                            <span>{description}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
