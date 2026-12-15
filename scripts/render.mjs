import React from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pages } from '../src/library.js'
import { head, documents } from '../seo.config.js'

const template = await readFile('dist/index.html', 'utf8')
const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
})
try {
    const { default: App } = await server.ssrLoadModule('/src/App.jsx')
    for (const path of [...Object.keys(pages), '/home/', '/gitme/']) {
        const route = Object.hasOwn(pages, path) ? path : '/'
        const content = renderToString(React.createElement(App, { route }))
        const html = template
            .replace('<title>Akif Ejaz</title>', () => head(route))
            .replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>')
        if (!html.includes('<h1') || !html.includes('rel="canonical"'))
            throw new Error('Prerender failed for ' + path)
        await mkdir('dist' + path, { recursive: true })
        await writeFile('dist' + path + 'index.html', html)
    }
    for (const [name, text] of Object.entries(documents())) await writeFile('dist/' + name, text)
} finally {
    await server.close()
}
