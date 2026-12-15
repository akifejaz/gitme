import React from 'react'
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { person } from '../userConfig.js'
import SiteHeader from './components/SiteHeader.jsx'
import GitMeChat from './components/GitMeChat.jsx'
import HomePage from './pages/HomePage.jsx'
import { Writing, Projects } from './pages/Archive.jsx'
import { About, Play } from './pages/About.jsx'
import Profile from './pages/ProfilePage.jsx'

const views = {
    '/': HomePage,
    '/writing/': Writing,
    '/projects/': Projects,
    '/about/': About,
    '/profile/': Profile,
    '/play/': Play,
}

export default function App({ route }) {
    const View = views[route] || HomePage
    return (
        <>
            <div className="siteBody">
                <a className="skip" href="#main">
                    Skip to content
                </a>
                <SiteHeader route={route} />
                <main id="main" className="shell">
                    <View />
                </main>
                <footer className="shell">
                    <a className="contact" href={'mailto:' + person.email}>
                        {person.email} <ArrowUpRight />
                    </a>
                    <div>
                        <a href="/feed.xml">RSS</a>
                        <a href={person.cv}>CV</a>
                        <a href={person.github}>GitHub</a>
                        <a href={person.linkedin}>LinkedIn</a>
                    </div>
                    <a className="tool" aria-label="Back to top" href="#top">
                        <ArrowUp />
                    </a>
                </footer>
            </div>
            <GitMeChat />
        </>
    )
}
