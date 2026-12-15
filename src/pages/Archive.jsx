import React, { useEffect, useState } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { articles, projects } from '../library.js'
import { Spot } from './HomePage.jsx'

function Out({ href, children }) {
    return (
        <a className="textLink" href={href}>
            {children}
            {href.startsWith('/') ? <ArrowRight /> : <ArrowUpRight />}
        </a>
    )
}

export function Writing() {
    const [filter, setFilter] = useState('All')
    const choices = ['All', 'Essays', 'Notes', 'Talks', 'Benchmarks', 'Research']
    useEffect(() => {
        function sync() {
            const selected = choices.find((c) => c.toLowerCase() === window.location.hash.slice(1))
            setFilter(selected || 'All')
        }
        sync()
        window.addEventListener('hashchange', sync)
        return () => window.removeEventListener('hashchange', sync)
    }, [])
    const visible = articles.filter((item) => filter === 'All' || item.category === filter)
    return (
        <div className="inner" id="blogs">
            <div className="pageHead">
                <div>
                    <h1>Writing &amp; talks</h1>
                    <p className="intro">
                        Board bring-up notes, benchmark results, research papers and talks. I also write about
                        Linux and AI.
                    </p>
                </div>
                <Spot index={0} />
            </div>
            <div className="filters" id="publications" aria-label="Filter the archive">
                {choices.map((c) => (
                    <a
                        href={c === 'All' ? '#all' : '#' + c.toLowerCase()}
                        key={c}
                        aria-current={filter === c ? 'true' : undefined}
                        onClick={() => setFilter(c)}
                    >
                        {c}
                    </a>
                ))}
            </div>
            <div aria-live="polite" className="archive">
                {visible.map((item) => (
                    <article key={item.href}>
                        <small>{item.date}</small>
                        <div>
                            <h2>
                                <a href={item.href}>
                                    {item.title} <ArrowUpRight />
                                </a>
                            </h2>
                            {item.summary && <p>{item.summary}</p>}
                            <div className="byline">
                                {item.channel}
                                {item.paper && <Out href={item.paper}>Read paper</Out>}
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    )
}
export function Projects() {
    return (
        <div className="inner" id="projects">
            <div className="pageHead">
                <div>
                    <h1>Projects</h1>
                    <p className="intro">
                        I work on RISC-V at 10xEngineers. My side projects range from clipping video to
                        reading circuit diagrams.
                    </p>
                </div>
                <Spot index={1} />
            </div>
            <div className="projectNav">
                <a href="#systems">Systems</a>
                <a href="#experiments">Side projects</a>
                <Out href="/profile/">Contributions</Out>
            </div>
            {[
                ['systems', 'Systems & open source', projects.slice(0, 7)],
                ['experiments', 'Side projects', projects.slice(7)],
            ].map(([id, title, items]) => (
                <section id={id} className="projectSection" key={id}>
                    <h2>{title}</h2>
                    {items.map((item) => (
                        <article key={item.id} id={item.id}>
                            <div>
                                <h3>
                                    <a href={'#' + item.id}>{item.title}</a>
                                </h3>
                                <small>{item.category}</small>
                            </div>
                            <div>
                                <p>{item.summary}</p>
                                <div className="links">
                                    <Out href={item.href}>{item.label}</Out>
                                    {item.extra && <Out href={item.extra}>{item.extraLabel}</Out>}
                                </div>
                            </div>
                        </article>
                    ))}
                </section>
            ))}
        </div>
    )
}
