import { person } from './userConfig.js'
import { articles, projects, pages, committer, lead } from './src/library.js'

export const origin = 'https://akifejaz.dev'
const escape = (s) =>
    s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export function head(path) {
    const [label, summary, preferredTitle] = pages[path]
    const title = escape(preferredTitle)
    const url = origin + path
    const home = origin + '/'
    const image = origin + '/akif.jpg'
    const profile = {
        '@type': 'Person',
        '@id': home + '#akif',
        name: person.name,
        url: home,
        image,
        jobTitle: 'Senior Engineer',
        worksFor: { '@type': 'Organization', name: '10xEngineers' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Information Technology University, Lahore' },
        sameAs: [person.github, person.linkedin, person.medium, person.research, committer],
    }
    const site = {
        '@type': 'WebSite',
        '@id': home + '#website',
        name: person.name,
        url: home,
        publisher: { '@id': profile['@id'] },
    }
    const isArchive = path.startsWith('/writing/')
    const page = {
        '@type': path === '/about/' ? 'ProfilePage' : isArchive || path === '/projects/' ? 'CollectionPage' : 'WebPage',
        '@id': url + '#page',
        name: preferredTitle,
        description: summary,
        url,
        inLanguage: 'en',
        isPartOf: { '@id': site['@id'] },
        [path === '/about/' ? 'mainEntity' : 'author']: profile,
    }
    if (path === '/' || path === '/about/') {
        page.primaryImageOfPage = { '@type': 'ImageObject', contentUrl: image, caption: person.name }
    }
    if (path !== '/') {
        const trail = [['Home', home]]
        if (isArchive && path !== '/writing/') trail.push(['Writing & talks', origin + '/writing/'])
        trail.push([label, url])
        page.breadcrumb = {
            '@type': 'BreadcrumbList',
            itemListElement: trail.map(([name, item], index) => ({
                '@type': 'ListItem', position: index + 1, name, item,
            })),
        }
    }
    const schema = {
        '@context': 'https://schema.org',
        '@graph': path === '/' ? [site, page] : [page],
    }
    return [
        '<title>' + title + '</title>',
        '<link rel="canonical" href="' + url + '">',
        '<meta name="description" content="' + escape(summary) + '">',
        '<meta name="robots" content="max-image-preview:large">',
        '<meta property="og:site_name" content="' + escape(person.name) + '">',
        '<meta property="og:title" content="' + title + '">',
        '<meta property="og:url" content="' + url + '">',
        '<meta property="og:description" content="' + escape(summary) + '">',
        '<meta property="og:type" content="' + (path === '/about/' ? 'profile' : 'website') + '">',
        '<meta property="og:image" content="' + image + '">',
        '<meta property="og:image:alt" content="Akif Ejaz">',
        '<meta name="twitter:card" content="summary">',
        '<script type="application/ld+json">' +
            JSON.stringify(schema).replaceAll('<', '\\u003c') +
            '</script>',
    ].join('\n')
}
export function documents() {
    const sitemap = Object.keys(pages)
        .map((path) => '<url><loc>' + origin + path + '</loc></url>')
        .join('\n')
    const rss = articles
        .map(
            (a) =>
                '<item><title>' +
                escape(a.title) +
                '</title><link>' +
                escape(a.href) +
                '</link><guid>' +
                escape(a.href) +
                '</guid><description>' +
                escape(a.summary || a.channel) +
                '</description></item>',
        )
        .join('\n')
    const outline = [
        '# ' + person.name,
        pages['/'][1],
        'Senior Engineer at 10xEngineers in Lahore, Pakistan.',
        'Eclipse Atesor project lead: ' + lead,
        'Eclipse ThreadX committer: ' + committer,
        '## Projects',
        ...projects.map((p) => '- [' + p.title + '](' + new URL(p.href, origin).href + '): ' + p.summary),
        '## Writing and talks',
        ...articles.map((a) => '- [' + a.title + '](' + a.href + ') · ' + a.channel + ' · ' + a.date),
        '## Contact',
        person.github,
        person.linkedin,
        'mailto:' + person.email,
    ]
    return {
        'robots.txt': 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
        'sitemap.xml':
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            sitemap +
            '</urlset>',
        'feed.xml':
            '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Akif Ejaz</title><link>' +
            origin +
            '/writing/</link><description>Writing and talks by Akif Ejaz</description>' +
            rss +
            '</channel></rss>',
        'llms.txt': outline.join('\n') + '\n',
    }
}
