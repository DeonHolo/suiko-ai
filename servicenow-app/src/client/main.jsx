import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app'
import { caretPath } from './brand'
import './app.css'

const rootElement = document.getElementById('root')
if (rootElement) {
    const icon = document.createElement('link')
    icon.rel = 'icon'
    icon.type = 'image/svg+xml'
    icon.href = 'data:image/svg+xml,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="5" fill="#fffefa"/><path d="${caretPath}" fill="#235441"/></svg>`
    )
    document.head.append(icon)

    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    )
}
