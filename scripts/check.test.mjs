import { test } from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { pages, articles, projects, patches, routeFor, currentWork, projectGroups, ocxVideo } from '../src/library.js'
import { neighbors, opening, solved, swap, shuffle } from '../src/puzzle.js'

const render = (path) => readFile('dist' + path + 'index.html', 'utf8')
for (const path of [...Object.keys(pages), '/home/', '/gitme/']) {
    test(path + ' has standalone HTML and valid internal links', async () => {
        const html = await render(path)
        assert.equal(html.match(/<h1[ >]/g)?.length, 1)
        assert.ok(html.includes('rel="canonical" href="https://akifejaz.dev' + routeFor(path) + '"'))
        assert.doesNotMatch(html, /undefined|%USER_|VITE_GITHUB|VITE_OPENROUTER/)
        for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
            const { origin, pathname, hash } = new URL(href, 'https://akifejaz.dev' + path)
            if (origin !== 'https://akifejaz.dev') continue
            if (!pathname.endsWith('/')) {
                await access('dist' + pathname)
                continue
            }
            const dest = await render(pathname)
            if (hash && !['#all', '#research', '#talks', '#notes', '#articles', '#benchmarks'].includes(hash)) {
                assert.ok(dest.includes('id="' + hash.slice(1) + '"'), href + ' not found')
            }
        }
    })
}
test('archive and project directory contain every entry', async () => {
    const archive = await render('/writing/'),
        catalog = await render('/projects/')
    for (const post of articles) assert.ok(archive.includes(post.href), post.href)
    for (const project of projects) assert.ok(catalog.includes('id="' + project.id + '"'))
    assert.equal((await readFile('dist/CNAME', 'utf8')).trim(), 'akifejaz.dev')
    for (const file of ['robots.txt', 'llms.txt', 'feed.xml', 'sitemap.xml']) await access('dist/' + file)
})
test('opening board takes four legal slides', () => {
    let board = opening
    for (const n of [14, 10, 11, 15]) {
        const i = board.indexOf(n),
            hole = board.indexOf(0)
        assert.ok(neighbors(hole).includes(i))
        board = swap(board, i, hole)
    }
    assert.ok(solved(board))
    assert.ok(!neighbors(3).includes(4))
})
test('shuffled boards are valid, unsolved, and reachable', () => {
    for (let trial = 0; trial < 100; trial++) {
        const b = shuffle()
        assert.equal(new Set(b).size, 16)
        assert.ok(!solved(b))
        const tiles = b.filter(Boolean)
        const inversions = tiles.reduce(
            (sum, n, i) => sum + tiles.slice(i + 1).filter((v) => v < n).length,
            0,
        )
        assert.equal((inversions + 4 - Math.floor(b.indexOf(0) / 4)) % 2, 1)
    }
})

test('home gives a short bio with a direct path to the longer personal page', async () => {
    const home = await render('/')
    assert.match(home, /<h1[^>]*><a href="\/">Akif Ejaz<\/a><\/h1>/)
    const intro = home.match(/<section[^>]+id="about"[^>]*>([\s\S]*?)<\/section>/)?.[1]
    assert.ok(intro)
    assert.match(intro, /<h2[^>]*>bio<\/h2>/)
    assert.equal(intro.match(/<p>/g)?.length, 1)
    for (const term of ['Akif Ejaz', 'systems and firmware engineer', 'Lahore', 'computer architecture',
        'operating systems', 'AI models', 'Senior Engineer', '10xEngineers', 'Eclipse ThreadX', 'Eclipse Atesor', 'project lead'])
        assert.ok(intro.includes(term), term)
    assert.doesNotMatch(intro, /make systems programming easier to learn/)
    assert.ok(intro.includes('Reach out'))
    const [bio, contacts] = intro.split('</p>')
    assert.match(bio, /what he learns\.\s*(?:<!-- -->\s*)*<a [^>]*href="\/about\/"[^>]*>read more\s*<svg/)
    assert.ok(!bio.includes('mailto:'))
    assert.match(contacts, /class="bioLinks"/)
    assert.match(contacts, /class="reachOut" href="mailto:akifejaz40@gmail.com"/)
    assert.deepEqual([...contacts.matchAll(/href="([^"]+)"/g)].map(([, href]) => href), [
        'mailto:akifejaz40@gmail.com', 'https://linkedin.com/in/akifejaz', 'https://github.com/akifejaz',
    ])
    assert.doesNotMatch(home, /board(-small)?\.svg|<picture|<canvas|<iframe|<img |Baud rate|Boot seL4|Selected patches/)
    for (const post of articles.slice(0, 6)) assert.ok(home.includes('href="' + post.href + '"'))
    for (const anchor of ['threadx', 'atesor', 'schdoc', 'cloud'])
        assert.ok(home.includes('/projects/#' + anchor), anchor)
})

test('about covers current work, personal projects and upstream changes', async () => {
    const about = await render('/about/')
    for (const term of ['<h1>About me</h1>', 'src="/akif.jpg"', 'What I’m working on', 'Outside work', '10xEngineers',
        'Eclipse ThreadX', 'Eclipse Atesor', 'device drivers', 'Altium', 'riscv-spec', '28d21dfcea01'])
        assert.ok(about.includes(term), term)
    for (const patch of patches) {
        assert.ok(about.includes('href="' + patch.href + '"'), patch.title)
        assert.ok(about.includes('<code>' + patch.ref + '</code>'), patch.ref)
    }
    assert.ok(about.includes('https://github.com/seL4/seL4/pull/1535'))
    assert.ok(about.includes('https://github.com/eclipse-threadx/threadx/pull/717'))
})

test('only the three current projects appear together, and every project has one home', async () => {
    const home = await render('/')
    const current = home.match(/<section id="projects"[\s\S]*?<\/section>/)?.[0]
    assert.deepEqual(currentWork.map((p) => p.id), ['threadx', 'atesor', 'cloud'])
    assert.deepEqual([...current.matchAll(/href="\/projects\/#([^"]+)"/g)].map((m) => m[1]), ['threadx', 'atesor', 'cloud'])
    const items = projectGroups.flatMap(([, , group]) => group.map((item) => item.id))
    assert.deepEqual(items.sort(), projects.map((item) => item.id).sort())
    assert.ok(home.includes('href="/projects/#experiments"'))
    assert.ok(home.includes('href="/projects/#qemu"'))
})

test('Research lists each ResearchGate entry, and Talks has the OCX recording', async () => {
    const papers = articles.filter((a) => a.category === 'Research')
    const ids = papers.map(({ href }) => href.match(/researchgate\.net\/publication\/(\d+)/)?.[1])
    assert.deepEqual(ids, ['408474392', '408460757', '392136748', '408460440', '397138073'])
    const archive = await render('/writing/')
    assert.match(archive, /href="#articles"/)
    assert.doesNotMatch(archive, /href="#essays"/)
    assert.ok(articles.some((a) => a.category === 'Talks' && a.href === ocxVideo))
    for (const path of ['/', '/writing/', '/about/']) assert.ok((await render(path)).includes(ocxVideo))
    assert.match(archive, /Watch on YouTube/)
    assert.ok((await readFile('dist/feed.xml', 'utf8')).includes(ocxVideo))
})

test('the assistant has sourced answers on static pages without a model or API key', async () => {
    const { findAnswer, suggestions, answerQuestion } = await import('../src/ask.js')
    for (const path of Object.keys(pages)) {
        const html = await render(path)
        assert.ok(html.includes('aria-label="Ask about Akif"'))
        assert.match(html, /aria-controls="ask-panel"/)
        assert.match(html, /<aside id="ask-panel" class="chat" hidden/)
        assert.doesNotMatch(html.match(/<header[\s\S]*?<\/header>/)?.[0], /askButton|ask-panel/)
    }
    const outside = findAnswer('What does he build outside work?')
    assert.equal(outside.topic, 'personal')
    for (const id of ['spec', 'schdoc']) {
        assert.ok(outside.links.some(([, href]) => href === '/projects/#' + id))
        assert.ok((await render('/about/')).includes('/projects/#' + id))
    }
    for (const question of suggestions) assert.notEqual(findAnswer(question).topic, 'unknown')
    assert.deepEqual(findAnswer(suggestions[0]).links.map((entry) => entry[0]), currentWork.map((p) => p.title))
    assert.ok(findAnswer('Where is his OCX recording?').links.some(([, href]) => href === ocxVideo))
    assert.equal(findAnswer('What has Akif published?').links.length, 5)
    assert.ok(findAnswer('Where did he study?').text.includes('2023'))
    assert.match(findAnswer('What are his main skills?').text, /C\+\+/)
    assert.match(findAnswer('How can I contact Akif?').text, /@gmail.com/)
    assert.equal(findAnswer('What is the weather on Mars?').topic, 'unknown')
    const reply = await answerQuestion('Tell me more about it', [{ topic: 'atesor' }], new AbortController().signal)
    assert.match(reply.text, /Atesor/)
    assert.ok(reply.links.some(([, href]) => href === 'https://eclipse.dev/atesor/'))
})
