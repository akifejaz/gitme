import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Moon, Search, Sun, X, Menu, ArrowRight } from 'lucide-react'
import { articles, projects, pages, patches } from '../library.js'
import { person } from '../../userConfig.js'

const links = [
    ['/writing/', 'Writing'],
    ['/projects/', 'Projects'],
    ['/profile/', 'Contributions'],
    ['/about/', 'About'],
]
const index = [
    ...Object.entries(pages).map(([href, [title, summary]]) => ({ href, title, summary, category: 'Page' })),
    { href: person.cv, title: 'Curriculum vitae', category: 'PDF', summary: 'CV résumé resume' },
    ...projects.map((item) => ({ ...item, href: '/projects/#' + item.id })),
    ...patches.map(({ project, ref, title, href }) => ({
        title, href, category: project + ' ' + ref, summary: 'Patch',
    })),
    ...articles,
]
function Finder() {
    const ref = useRef(null)
    const input = useRef(null)
    const [q, setQ] = useState('')
    function open() {
        setQ('')
        ref.current.showModal()
        input.current.focus()
    }
    useEffect(() => {
        const key = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault()
                if (window.matchMedia('(max-width: 639px)').matches && document.querySelector('.chat:not([hidden])')) return
                if (ref.current.open) ref.current.close()
                else open()
            }
        }
        window.addEventListener('keydown', key)
        return () => window.removeEventListener('keydown', key)
    }, [])
    const terms = q.trim().toLowerCase().split(/\s+/)
    const results = index
        .filter((it) =>
            terms.every((t) =>
                [it.title, it.category, it.summary, it.channel].join(' ').toLowerCase().includes(t),
            ),
        )
        .sort(
            (a, b) =>
                Number(b.title.toLowerCase().includes(q.trim().toLowerCase())) -
                Number(a.title.toLowerCase().includes(q.trim().toLowerCase())),
        )
    return (
        <>
            <button className="tool" title="Search (Ctrl or ⌘ K)" aria-label="Search the site" onClick={open}>
                <Search />
            </button>
            <dialog
                ref={ref}
                aria-label="Search the site"
                onClick={(e) => {
                    if (e.target === ref.current) ref.current.close()
                }}
            >
                <div className="find">
                    <div className="query">
                        <Search />
                        <input
                            ref={input}
                            type="search"
                            aria-label="Search"
                            placeholder="Search notes, projects, pages…"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') ref.current.querySelector('a')?.click()
                            }}
                        />
                        <button
                            className="tool"
                            aria-label="Close search"
                            onClick={() => ref.current.close()}
                        >
                            <X />
                        </button>
                    </div>
                    <div className="results">
                        {results.length === 0 && <p>No matches. Try “Linux” or “puzzle”.</p>}
                        {(q.trim() ? results : results.slice(0, 7)).map((item) => (
                            <a key={item.href} href={item.href} onClick={() => ref.current.close()}>
                                <span>{item.title}</span>
                                <small>{item.category}</small>
                                {item.href.startsWith('http') ? <ArrowUpRight /> : <ArrowRight />}
                            </a>
                        ))}
                    </div>
                </div>
            </dialog>
        </>
    )
}

export default function SiteHeader({ route }) {
    const [expanded, setExpanded] = useState(false)
    function toggle() {
        const dark = document.documentElement.classList.toggle('dark')
        try {
            localStorage.setItem('gitme-theme', dark ? 'dark' : 'light')
        } catch {}
    }
    return (
        <header
            className="mast shell"
            onKeyDown={(e) => {
                if (e.key === 'Escape') setExpanded(false)
            }}
        >
            {route === '/' ? (
                <h1 className="brand"><a href="/">{person.name}</a></h1>
            ) : (
                <a className="brand" href="/" aria-label="Akif Ejaz home">{person.name}</a>
            )}
            <nav aria-label="Main" id="nav" className={expanded ? 'expanded' : ''}>
                {links.map(([url, name]) => (
                    <a key={url} href={url} aria-current={route === url ? 'page' : route.startsWith(url) ? 'location' : undefined}>
                        {name}
                    </a>
                ))}
            </nav>
            <div className="tools">
                <Finder />
                <button
                    className="tool"
                    onClick={toggle}
                    aria-label="Toggle light and dark theme"
                    title="Change theme"
                >
                    <Moon className="moon" />
                    <Sun className="sun" />
                </button>
                <button
                    className="tool menu"
                    onClick={() => setExpanded(!expanded)}
                    aria-controls="nav"
                    aria-expanded={expanded}
                    aria-label={expanded ? 'Close navigation' : 'Open navigation'}
                >
                    {expanded ? <X /> : <Menu />}
                </button>
            </div>
        </header>
    )
}
