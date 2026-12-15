import React, { useEffect, useState } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { articles, projectGroups, ocxVideo, ocxSchedule } from '../library.js'
import { person } from '../../userConfig.js'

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
    const choices = ['All', 'Articles', 'Notes', 'Talks', 'Benchmarks', 'Research']
    useEffect(() => {
        function sync() {
            const hash = window.location.hash.slice(1).toLowerCase()
            const selected = choices.find((c) => c.toLowerCase() === (hash === 'essays' ? 'articles' : hash))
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
            {filter === 'Research' && (
                <div className="researchSource">
                    <Out href={person.research}>ResearchGate profile</Out>
                </div>
            )}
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
                                <span>{item.channel}</span>
                                {item.href === ocxVideo && (
                                    <>
                                        <Out href={item.href}>Watch on YouTube</Out>
                                        <Out href={ocxSchedule}>Programme</Out>
                                    </>
                                )}
                                {item.category === 'Research' && <Out href={item.href}>ResearchGate</Out>}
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
                        My current work, things I build on my own, and selected contributions to other projects.
                    </p>
                </div>
            </div>
            <div className="projectNav">
                {projectGroups.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
                <Out href="/profile/">All contributions</Out>
            </div>
            {projectGroups.map(([id, title, items]) => (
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
