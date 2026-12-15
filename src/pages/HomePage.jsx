import React from 'react'
import BootDemo from '../components/BootDemo.jsx'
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
import { articles, projects, lead, committer } from '../library.js'

const port = projects.find((project) => project.id === 'sel4').href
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
    return (
        <svg
            className="spot"
            viewBox="0 0 80 72"
            fill="none"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {index === 0 ? <Manual /> : index === 1 ? <Board /> : <Scope />}
        </svg>
    )
}

function Manual() {
    return (
        <g transform="rotate(-7 40 36)">
            <path d="M5 14q17-4 35 6 16-10 35-6v43q-18-4-35 5-15-9-35-5z" fill="var(--subtle)" />
            <path d="M8 11q16-1 32 9 16-10 32-9v42q-16 0-32 9-16-9-32-9z" fill="var(--paper)" />
            <path d="M11 8q13 0 29 12v39q-15-10-29-10zM69 8Q56 8 40 20v39q15-10 29-10z" fill="var(--paper)" />
            <path
                d="M16 18q9 1 18 7m-18-1q9 1 18 7m-18-1q7 1 13 5m-13 4q9 1 17 6m14-18q8-6 17-8m-17 14q8-6 17-8m-17 14q7-5 12-6m-12 13q9-6 17-8"
                strokeWidth="1.1"
            />
            <path d="m36 18 4 2v46l-3-4-3 2 2-10z" stroke="var(--bright)" fill="var(--bright)" />
        </g>
    )
}

function Board() {
    return (
        <g transform="rotate(-12 40 36)">
            <rect x="6" y="12" width="66" height="48" rx="5" fill="var(--subtle)" />
            <path d="M6 52v4q0 6 6 6h55q5 0 5-6" />
            {[12, 66].flatMap((x) =>
                [18, 54].map((y) => <circle key={x + '-' + y} cx={x} cy={y} r="2" fill="var(--paper)" />),
            )}
            <path d="M19 18h37m-37 4h37" strokeWidth="2.6" strokeDasharray="1 3" />
            <path d="M14 30h11v6h-8v9h10m17-11h5v-5h9m-14 11h6v5h10m-23 0v8h10" strokeWidth="1.1" />
            <path d="M59 24h15v11H59zM59 39h15v11H59zM17 51h11v10H17z" fill="var(--paper)" />
            <path d="M70 27v5m0 10v5M20 58h5M26 30h21m-21 5h21m-21 5h21" strokeWidth="1.1" />
            <path d="M30 28h14v15H30z" fill="var(--bright)" stroke="var(--accent)" />
        </g>
    )
}

function Scope() {
    return (
        <g transform="rotate(-4 40 36)">
            <path d="M13 46 8 56l54 4 9-8V15L60 9H14q-5 0-5 6v26q0 5 4 5Z" fill="var(--subtle)" />
            <rect x="9" y="9" width="53" height="40" rx="5" fill="var(--paper)" />
            <rect x="14" y="14" width="43" height="29" rx="4" fill="var(--subtle)" />
            <path d="M17 30h6l3-6 6 13 7-19 6 15 3-5h6" stroke="var(--bright)" strokeWidth="2.3" />
            <path
                d="M65 19v15m3-13v12m-23 13h8M12 50l50 4v6L8 56zM5 58l8-5 46 4-7 8-48-4z"
                fill="var(--paper)"
            />
            <path d="m12 56 39 4m-43-2 40 4" strokeDasharray="2 2" strokeWidth="1.1" />
        </g>
    )
}

export default function HomePage() {
    return (
        <>
            <section className="hero" id="about">
                <div className="bio">
                    <h1>
                        I port operating systems to <em>RISC-V.</em>
                    </h1>
                    <p>
                        I’m Akif Ejaz, a senior systems and firmware engineer at 10xEngineers in Lahore,
                        Pakistan.
                    </p>
                    <p>
                        I wrote the{' '}
                        <a href="https://github.com/seL4/util_libs/pull/202">serial and timer drivers</a> for
                        my seL4 port to the Banana Pi BPI-F3. I’m also an{' '}
                        <a href={committer}>Eclipse ThreadX</a> committer and lead{' '}
                        <a href={lead}>Eclipse Atesor</a>.
                    </p>
                    <div className="hello">
                        <a href="/about/" className="aboutLink">
                            More about me <ArrowRight />
                        </a>
                        <Socials />
                    </div>
                </div>
                <BootDemo port={port} />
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
                                <span className="postTitle">{post.title.replaceAll('RISC-V', 'RISC‑V')}</span>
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
