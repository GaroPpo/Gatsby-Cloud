import React, { useEffect, useState } from 'react'
import { Link } from 'gatsby'

import PersonLogo from '../assets/favicon.png'
import { SunIcon, MoonIcon } from './Icons'

const mainNavItems = [
  { url: '/about/', label: 'About' },
  { url: '/blog/', label: 'Blog' },
  { url: '/project/', label: 'Projects' },
]

function NavClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Makassar',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date())
      setTime(formatted)
    }

    updateClock()
    const timer = window.setInterval(updateClock, 15000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <span
      className="nav-clock"
      title="Local time in Makassar, Indonesia (WITA, UTC+8)"
      aria-label={time ? `Makassar local time ${time} WITA` : 'Makassar time'}
    >
      <span className="nav-clock-dot" aria-hidden="true" />
      <span>{time || '--:--'} WITA</span>
    </span>
  )
}

export const Navigation = ({ theme, onUpdateTheme }) => {
  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <div className="nav-left">
          <Link to="/" className="nav-brand">
            <span className="nav-brand-mark">
              <img src={PersonLogo} alt="Eric Liputra" />
            </span>
            <span className="nav-brand-name">Eric Liputra</span>
          </Link>
          <NavClock />
        </div>

        <div className="nav-actions">
          <nav className="nav-links" aria-label="Primary">
            {mainNavItems.map((item) => (
              <Link
                key={item.url}
                to={item.url}
                activeClassName="active"
                partiallyActive={item.url !== '/'}
                className="nav-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <span className="nav-divider" aria-hidden="true" />

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onUpdateTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
          >
            {theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          </button>
        </div>
      </div>
    </header>
  )
}
