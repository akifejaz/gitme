import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { person } from '../../userConfig.js'
import snapshot from '../activity.json'

const author = 'author%3A' + person.handle
const api = 'https://api.github.com/search/issues?q=' + author + '+is%3Apublic&sort=created&order=desc&per_page=100'

export default function ProfilePage() {
    const [rows, setRows] = useState(snapshot)
    const [live, setLive] = useState(false)
    const [q, setQ] = useState('')
    const [kind, setKind] = useState('All')
    const [count, setCount] = useState(15)
    useEffect(() => {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 8000)
        fetch(api, { signal: controller.signal, credentials: 'omit' })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
                const items = data?.items?.filter((it) => it.html_url.startsWith('https://github.com/'))
                if (!items?.length) return
                setRows(
                    items.map((it) => [
                        it.title,
                        it.html_url,
                        it.created_at.slice(0, 10),
                        it.pull_request?.merged_at ? 'merged' : it.state,
                    ]),
                )
                setLive(true)
            })
            .catch(() => {})
            .finally(() => clearTimeout(timer))
        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    }, [])
    const filtered = rows.filter(
        ([title, url, , state]) =>
            (kind === 'All' ||
                (kind === 'Merged'
                    ? state === 'merged'
                    : url.includes(kind === 'Issues' ? '/issues/' : '/pull/'))) &&
            (title + ' ' + url).toLowerCase().includes(q.toLowerCase()),
    )
    return (
        <div className="inner">
            <h1>Contributions</h1>
            <p className="intro">
                My public pull requests and issues. You can also browse my{' '}
                <a href={'https://github.com/search?q=' + author + '&type=discussions'}>
                    GitHub discussions
                </a>
                .
            </p>
            <div className="filters">
                {['All', 'Pull requests', 'Issues', 'Merged'].map((k) => (
                    <button
                        key={k}
                        aria-pressed={k === kind}
                        onClick={() => {
                            setKind(k)
                            setCount(15)
                        }}
                    >
                        {k}
                    </button>
                ))}
            </div>
            <input
                className="activityQuery"
                type="search"
                placeholder="Filter by title or repository"
                aria-label="Filter contributions"
                value={q}
                onChange={(e) => {
                    setQ(e.target.value)
                    setCount(15)
                }}
            />
            <p className="micro" role="status">
                {filtered.length} results ·{' '}
                {live ? 'From GitHub' : 'Saved activity through ' + snapshot[0][2]}
            </p>
            {filtered.slice(0, count).map(([title, url, date, state]) => (
                <a href={url} key={url} className="activityRow">
                    <span>
                        <small>
                            {url.split('/').slice(3, 5).join('/')} · {date} · {state}
                        </small>
                        {title}
                    </span>
                    <ArrowUpRight />
                </a>
            ))}
            {filtered.length > count && (
                <button className="textLink" onClick={() => setCount(count + 15)}>
                    Load more <ArrowUpRight />
                </button>
            )}
        </div>
    )
}
