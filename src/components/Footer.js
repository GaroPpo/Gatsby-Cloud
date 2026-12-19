import React from 'react'
import { Link } from 'gatsby'

import config from '../utils/config'

export const socialLinks = [
  {
    text: 'GitHub',
    url: 'https://www.github.com/GaroPpo/',
  },
  {
    text: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ericliputra/',
  },
  {
    text: 'Instagram',
    url: 'https://www.instagram.com/EricLiputra/',
  },
  {
    text: 'Facebook',
    url: 'https://www.facebook.com/EricLiputra/',
  },
]

export const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link to="/" className="footer-name">
              {config.siteTitle}
            </Link>
            <span className="footer-note">
              Makassar, Indonesia · Built with curiosity &amp; care
            </span>
          </div>

          <nav className="footer-links" aria-label="Footer">
            <Link to="/about/">About</Link>
            <Link to="/blog/">Blog</Link>
            <Link to="/project/">Projects</Link>
            {socialLinks.map((link) => (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                key={link.url}
              >
                {link.text}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {config.siteTitle}
          </span>
          <span>
            Powered by{' '}
            <a
              href="https://www.gatsbyjs.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Gatsby
            </a>{' '}
            &amp;{' '}
            <a
              href="https://github.com/GaroPpo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
