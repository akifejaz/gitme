import React, { useEffect, useRef, useState } from 'react'
import { MessageSquare, Send, X } from 'lucide-react'
import { answerQuestion, suggestions } from '../ask.js'

export default function GitMeChat() {
    const dialog = useRef(null)
    const field = useRef(null)
    const log = useRef(null)
    const request = useRef(null)
    const [history, setHistory] = useState([])
    const [draft, setDraft] = useState('')
    const [pending, setPending] = useState('')

    useEffect(() => () => request.current?.abort(), [])
    useEffect(() => {
        if (log.current) log.current.scrollTop = log.current.scrollHeight
    }, [history, pending])

    function cancel() {
        request.current?.abort()
        request.current = null
        setPending('')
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
        setHistory((rows) => [...rows, { question, ...reply }].slice(-12))
        setPending('')
        request.current = null
    }

    return (
        <>
            <button className="askButton" aria-label="Ask about Akif" aria-haspopup="dialog"
                onClick={() => { dialog.current.showModal(); field.current.focus() }}>
                <MessageSquare aria-hidden="true" />
                <span>Ask<span className="askLong"> about Akif</span></span>
            </button>
            <dialog ref={dialog} className="chat" aria-labelledby="askTitle" onClose={cancel}
                onClick={(e) => { if (e.target === dialog.current) dialog.current.close() }}>
                <div className="chatBody">
                    <div className="chatHeading">
                        <h2 id="askTitle">Ask about Akif</h2>
                        {history.length > 0 && (
                            <button className="clearChat" onClick={() => { cancel(); setHistory([]); setDraft(''); field.current.focus() }}>
                                Clear chat
                            </button>
                        )}
                        <button className="tool" aria-label="Close chat" onClick={() => dialog.current.close()}><X /></button>
                    </div>
                    <div ref={log} role="log" aria-label="Conversation" aria-live="polite" className="chatLog">
                        {history.length === 0 && !pending && (
                            <div className="chatStart">
                                <p>Ask a question about Akif’s work, background, or writing. Answers use the material on this site.</p>
                                {suggestions.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}
                            </div>
                        )}
                        {history.map(({ question, text, links }, i) => (
                            <div className="turn" key={i}>
                                <p className="asked">{question}</p>
                                <p>{text}</p>
                                <div className="chatSources">
                                    {links.map(([label, url]) => (
                                        <a href={url} key={url} onClick={() => dialog.current.close()}>{label}</a>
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
                    <small>Questions stay on this device.</small>
                </div>
            </dialog>
        </>
    )
}
