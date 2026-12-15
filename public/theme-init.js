// Apply the reader's saved preference before first paint.
try {
    if (localStorage.getItem('gitme-theme') === 'dark') document.documentElement.classList.add('dark')
} catch {}

// Keep links shared before archive filters had their own URLs.
const redirects = {
    '#publications': '/writing/research/',
    '#certifications': '/about/#certifications',
    '#experience': '/about/#experience',
    '#education': '/about/#education',
    '#skills': '/about/#skills',
    '#orgs': '/profile/',
    '#now': '/profile/',
    '#faq': '/about/',
    '#contact': '/about/#contact',
}
function resolveOldLink() {
    const path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/')
    const hash = location.hash.toLowerCase()
    if (['/', '/home/', '/gitme/'].includes(path) && Object.hasOwn(redirects, hash)) {
        location.replace(redirects[hash])
    } else if (path === '/writing/' && /^#(all|essays|articles|notes|talks|benchmarks|research)$/.test(hash)) {
        const topic = hash === '#essays' ? 'articles' : hash.slice(1)
        const destination = topic === 'all' ? '/writing/' : '/writing/' + topic + '/'
        location.replace(destination + location.search)
    }
}
resolveOldLink()
window.addEventListener('hashchange', resolveOldLink)
