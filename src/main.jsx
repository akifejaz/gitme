import React from 'react'
import { hydrateRoot, createRoot } from 'react-dom/client'
import App from './App.jsx'
import { routeFor } from './library.js'
import './index.css'

const route = routeFor(location.pathname)
const app = <App route={route} />
const root = document.getElementById('root')
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

if (location.hash)
    requestAnimationFrame(() => {
        const target = document.getElementById(location.hash.slice(1))
        if (target instanceof HTMLDetailsElement) target.open = true
        target?.scrollIntoView()
    })
