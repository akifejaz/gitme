// Apply the reader's saved preference before first paint.
try {
    if (localStorage.getItem('gitme-theme') === 'dark') document.documentElement.classList.add('dark')
} catch {}

const redirects = {
    '#publications': '/writing/#research',
    '#certifications': '/about/#certifications',
    '#experience': '/about/#experience',
    '#education': '/about/#education',
    '#skills': '/about/#skills',
    '#orgs': '/profile/',
    '#now': '/profile/',
    '#faq': '/about/',
    '#contact': '/about/#contact',
}
if (['/', '/home', '/home/'].includes(location.pathname) && Object.hasOwn(redirects, location.hash)) {
    location.replace(redirects[location.hash])
}
