import { test } from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { pages, articles, projects, patches, routeFor } from '../src/library.js'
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
            if (hash && !['#all', '#research', '#talks', '#notes', '#essays', '#benchmarks'].includes(hash)) {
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
        'operating systems', 'AI models', 'systems programming'])
        assert.ok(intro.includes(term), term)
    assert.doesNotMatch(intro, /10xEngineers|Cloud-V|ThreadX|Atesor/)
    assert.ok(intro.includes('href="/about/">Read more about me</a>'))
    assert.doesNotMatch(home, /board(-small)?\.svg|<picture|<canvas|<iframe|<img |Baud rate|Boot seL4|Selected patches/)
    for (const post of articles.slice(0, 6)) assert.ok(home.includes('href="' + post.href + '"'))
    for (const anchor of ['threadx', 'atesor', 'crux', 'cloud'])
        assert.ok(home.includes('/projects/#' + anchor), anchor)
})

test('about covers current work, personal projects and upstream changes', async () => {
    const about = await render('/about/')
    for (const term of ['<h1>About me</h1>', 'src="/akif.jpg"', 'What I’m working on', 'Outside work', '10xEngineers',
        'Eclipse ThreadX', 'Eclipse Atesor', 'device drivers', 'Crux', '28d21dfcea01'])
        assert.ok(about.includes(term), term)
    for (const patch of patches) {
        assert.ok(about.includes('href="' + patch.href + '"'), patch.title)
        assert.ok(about.includes('<code>' + patch.ref + '</code>'), patch.ref)
    }
    assert.ok(about.includes('https://github.com/seL4/seL4/pull/1535'))
    assert.ok(about.includes('https://github.com/eclipse-threadx/threadx/pull/717'))
})
