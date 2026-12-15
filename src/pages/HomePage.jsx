import React from 'react'
import {
    ArrowRight,
    ArrowUpRight,
    Github,
    Linkedin,
    Mail,
    Cpu,
    PackageOpen,
    Clapperboard,
    Puzzle,
} from 'lucide-react'
import { person } from '../../userConfig.js'
import { articles, projects, atesor, committer } from '../library.js'

const features = [articles[1], articles[3], articles[4]]
const desk = [
    ['atesor', PackageOpen, 'Porting software to RISC-V'],
    ['threadx', Cpu, 'Real-time operating systems'],
    ['crux', Clapperboard, 'A local video clipper'],
]
export function Socials() {
    return (
        <div className="socials">
            <a href={person.github} aria-label="GitHub" title="GitHub">
                <Github />
            </a>
            <a href={person.linkedin} aria-label="LinkedIn" title="LinkedIn">
                <Linkedin />
            </a>
            <a href={'mailto:' + person.email} aria-label="Email Akif" title={person.email}>
                <Mail />
            </a>
        </div>
    )
}
export function Spot({ index }) {
    return <span aria-hidden="true" className={'spot spot' + index} />
}
export default function HomePage() {
    return (
        <>
            <section className="hero" id="about">
                <div className="greeting">
                    <h1>
                        Hey, I’m <em>Akif.</em>
                    </h1>
                    <p>
                        I’m a systems engineer in Lahore, Pakistan. I get new RISC-V boards to boot and write
                        about what happens when they don’t.
                    </p>
                    <p>
                        At 10xEngineers, I work on <a href={committer}>Eclipse ThreadX</a> and lead{' '}
                        <a href={atesor}>Eclipse Atesor</a>.
                    </p>
                    <div className="hello">
                        <a href="/about/" className="primary">
                            More about me <ArrowRight />
                        </a>
                        <Socials />
                    </div>
                </div>
                <img
                    className="portrait"
                    width="1448"
                    height="1086"
                    src="/akif-at-work.webp"
                    fetchpriority="high"
                    alt="Ink illustration of Akif examining a small computer at his desk, with the Lahore skyline behind him"
                />
            </section>
            <div className="columns">
                <section id="blogs">
                    <div className="sectionHead">
                        <h2>Recent writing</h2>
                        <a href="/writing/">
                            All writing <ArrowRight />
                        </a>
                    </div>
                    {features.map((post, i) => (
                        <a key={post.href} className="story" href={post.href}>
                            <Spot index={i} />
                            <span>
                                <span className="postTitle">{post.title}</span>
                                <small>
                                    {post.date} <b>·</b> {post.channel}
                                </small>
                            </span>
                            <ArrowUpRight />
                        </a>
                    ))}
                </section>
                <section id="projects">
                    <div className="sectionHead">
                        <h2>On my desk</h2>
                        <a href="/projects/">
                            All projects <ArrowRight />
                        </a>
                    </div>
                    {desk.map(([id, Icon, description]) => {
                        const item = projects.find((p) => p.id === id)
                        return (
                            <a key={id} href={'/projects/#' + id} className="deskLink">
                                <Icon className="projectIcon" strokeWidth={1.5} />
                                <span>
                                    <span className="postTitle">{item.title}</span>
                                    <small>{description}</small>
                                </span>
                                <ArrowRight />
                            </a>
                        )
                    })}
                </section>
            </div>
            <a href="/play/" className="aside">
                <Puzzle />
                <span>
                    I wrote a solver for the 15 puzzle. <strong>Want to try it by hand?</strong>
                </span>
                <ArrowRight />
            </a>
        </>
    )
}
