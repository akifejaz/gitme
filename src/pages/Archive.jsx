import React from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { articles, projectGroups, ocxVideo, ocxSchedule, pages, writingPaths, writingCategory } from '../library.js'
import { person } from '../../userConfig.js'

function Out({ href, children }) {
    return (
        <a className="textLink" href={href}>
            {children}
            {href.startsWith('/') ? <ArrowRight /> : <ArrowUpRight />}
        </a>
    )
}

const introductions = {
    All: 'Board bring-up notes, benchmark results, research papers and talks. I also write about Linux and AI.',
    Articles: 'Longer pieces on RISC-V, operating systems and AI, from porting a microkernel to running a model locally.',
    Notes: 'Short proposals and technical discussions. My ThreadX testing proposal covers how a GitHub check could send a build to a physical RISC-V board in the Cloud-V lab.',
    Talks: 'Recordings and conference materials from OCX Webinar Week and RISC-V Summit Europe.',
    Benchmarks: 'How do RISC-V boards compare? These reports cover single-core and multicore performance across several benchmark suites.',
    Research: 'Conference papers, journal articles and my undergraduate thesis on designing an AI accelerator for RISC-V.',
}

export function Writing({ route }) {
    const filter = writingCategory(route)
    const visible = articles.filter((item) => filter === 'All' || item.category === filter)
    return (
        <div className="inner" id="blogs">
            <div className="pageHead">
                <div>
                    <h1>{pages[route][0]}</h1>
                    <p className="intro">{introductions[filter]}</p>
                </div>
            </div>
            <div className="filters" id="publications" aria-label="Filter the archive">
                {writingPaths.map((path) => (
                    <a href={path} key={path} aria-current={route === path ? 'page' : undefined}>
                        {writingCategory(path)}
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
