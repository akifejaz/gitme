import React, { useEffect, useRef, useState } from 'react'
import { MessageSquare, Send, X } from 'lucide-react'
import { answerQuestion, suggestions } from '../ask.js'

const sessionKey = 'akif:conversation:v1'

function readSession() {
    try {
        const saved = JSON.parse(sessionStorage.getItem(sessionKey))
        if (Array.isArray(saved?.history)) return saved
    } catch {}
    return { history: [], open: false }
}

export default function GitMeChat() {
    const launcher = useRef(null)
    const field = useRef(null)
    const log = useRef(null)
    const request = useRef(null)
    const [open, setOpen] = useState(false)
    const [history, setHistory] = useState([])
    const [draft, setDraft] = useState('')
    const [pending, setPending] = useState('')

    // Each site page loads separately. Keep the conversation in this tab only.
    useEffect(() => {
        const saved = readSession()
        setHistory(saved.history)
        setOpen(saved.open && !window.matchMedia('(max-width: 639px)').matches)
        return () => request.current?.abort()
    }, [])

    useEffect(() => {
        if (open) log.current.scrollTop = log.current.scrollHeight
    }, [history, pending, open])

    function remember(visible, turns) {
        try {
            if (!visible && !turns.length) sessionStorage.removeItem(sessionKey)
            else sessionStorage.setItem(sessionKey, JSON.stringify({ open: visible, history: turns }))
        } catch {}
    }

    function cancel() {
        request.current?.abort()
        request.current = null
        setPending('')
    }

    function show() {
        setOpen(true)
        remember(true, history)
        requestAnimationFrame(() => field.current?.focus({ preventScroll: true }))
    }

    function close() {
        cancel()
        setOpen(false)
        remember(false, history)
        requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }))
    }

    function clear() {
        cancel()
        setDraft('')
        setHistory([])
        remember(true, [])
        field.current.focus()
    }

    async function send(value) {
        const question = value.trim()
        if (!question || request.current) return
        const task = new AbortController()
        request.current = task
        setPending(question)
        setDraft('')
        field.current.focus()
        const reply = await answerQuestion(question, history, task.signal)
        if (task.signal.aborted) return
        const next = [...history, { question, ...reply }].slice(-12)
        setHistory(next)
        remember(true, next)
        setPending('')
        request.current = null
    }

    return (
        <>
            <button ref={launcher} hidden={open} className="askButton" aria-label="Ask about Akif"
                aria-expanded={open} aria-controls="ask-panel" onClick={show}>
                <MessageSquare aria-hidden="true" />
                <span>Ask<span className="askLong"> about Akif</span></span>
            </button>
            <aside id="ask-panel" className="chat" hidden={!open} aria-labelledby="askTitle"
                onKeyDown={(event) => { if (event.key === 'Escape') close() }}>
                <div className="chatHeading">
                    <h2 id="askTitle">Ask about Akif</h2>
                    {history.length > 0 && <button className="clearChat" onClick={clear}>Clear chat</button>}
                    <button className="tool" aria-label="Close chat" onClick={close}><X /></button>
                </div>
                <div ref={log} role="log" aria-label="Conversation" aria-live="polite" className="chatLog">
                    {history.length === 0 && !pending && (
                        <div className="chatStart">
                            <p>Ask about Akif’s work, background, or writing. Answers draw on this site.</p>
                            {suggestions.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}
                        </div>
                    )}
                    {history.map(({ question, text, links }, i) => (
                        <div className="turn" key={i}>
                            <p className="asked">{question}</p>
                            <p>{text}</p>
                            <div className="chatSources">
                                {links.map(([label, url]) => (
                                    <a href={url} key={url}
                                        onClick={() => {
                                            if (window.matchMedia('(max-width: 639px)').matches) close()
                                        }}>
                                        {label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                    {pending && <div className="turn"><p className="asked">{pending}</p><p>Checking Akif’s notes…</p></div>}
                </div>
                <form onSubmit={(e) => { e.preventDefault(); send(draft) }}>
                    <input aria-label="Ask a question about Akif" placeholder="Ask about Akif…" maxLength={500}
                        ref={field} value={draft} onChange={(e) => setDraft(e.target.value)} />
                    <button className="tool" type="submit" aria-label="Send" disabled={!draft.trim() || !!pending}>
                        <Send />
                    </button>
                </form>
                <small>Questions stay in this tab.</small>
            </aside>
        </>
    )
}
