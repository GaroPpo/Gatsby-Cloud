import React, { useState, useEffect } from 'react'

import { Navigation } from './Navigation'
import { Footer } from './Footer'

import '../style/new-moon.css'
import '../style/style.css'
import '../style/responsive.css'

const updateThemeColorMeta = (theme) => {
  const color = theme === 'dark' ? '#0e1015' : '#fafaf8'
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', color)
  }
}

export const Layout = ({ children }) => {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme')
    const initialTheme =
      savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light'

    setTheme(initialTheme)
    document.documentElement.setAttribute('data-theme', initialTheme)
    updateThemeColorMeta(initialTheme)
  }, [])

  const onUpdateTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    window.localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    updateThemeColorMeta(newTheme)
    setTheme(newTheme)
  }

  return (
    <div id="layout" className="layout">
      <Navigation onUpdateTheme={onUpdateTheme} theme={theme} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
