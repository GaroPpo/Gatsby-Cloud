import React from 'react'
import { Link } from 'gatsby'

import { Layout } from '../components/Layout'
import { SEO } from '../components/SEO'
import { ArrowLeftIcon } from '../components/Icons'

export default function FourOhFour() {
  return (
    <div className="container not-found">
        <p className="not-found-code">404</p>
        <h1 className="not-found-title">You’ve drifted off the map.</h1>
        <p className="not-found-copy">
          This page doesn’t exist — kind of like the deep ocean. The ocean
          makes up about 71% of the Earth’s surface and holds 99% of all
          habitable space, yet only around 5% has been explored and charted.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <ArrowLeftIcon size={15} />
            <span>Back home</span>
          </Link>
          <Link to="/blog/" className="btn btn-secondary">
            Browse writing
          </Link>
      </div>
    </div>
  )
}

FourOhFour.Layout = Layout

export const Head = ({ location }) => (
  <SEO title="404 — Page Not Found" pathname={location.pathname} />
)
