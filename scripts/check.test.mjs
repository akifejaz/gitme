import { test } from 'node:test'
import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { pages, articles, projects, routeFor } from '../src/library.js'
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

test('the introduction connects the board demo to Akif’s engineering work', async () => {
    const html = await render('/')
    const intro = html.match(/<section[^>]+id="about"[^>]*>([\s\S]*?)<\/section>/)?.[1]
    assert.ok(intro, 'missing introduction')
    assert.ok(
        /<h1[\s\S]*?operating systems[\s\S]*?RISC-V[\s\S]*?<\/h1>/.test(intro),
        'the headline should state the specialty',
    )
    assert.match(intro, /firmware/i)
    assert.match(intro, /Banana Pi BPI-F3/)
    assert.match(intro, /Boot seL4/)
    for (const href of [
        'https://github.com/seL4/seL4/pull/1535',
        'https://github.com/seL4/util_libs/pull/202',
        'https://projects.eclipse.org/projects/iot.threadx/CM/akifejaz',
        'https://projects.eclipse.org/projects/openhw.atesor/who',
    ])
        assert.ok(intro.includes('href="' + href + '"'), href)
    assert.ok(html.includes('src="/akif-portrait.webp"'))
    await access('dist/akif-portrait.webp')
    assert.ok(html.includes('property="og:image" content="https://akifejaz.dev/akif.jpg"'))
})
