import React from 'react'
import { Link } from 'gatsby'

import { Layout } from '../components/Layout'
import { SEO } from '../components/SEO'
import { ExternalLinkIcon } from '../components/Icons'
import { projectsList } from '../data/projectsList'

export default function Projects() {
  return (
    <div className="container">
        <header className="page-header page-header-bordered">
          <span className="section-kicker">Work</span>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">
            A curated archive of WordPress themes, desktop utilities, and web
            projects I’ve built and shared over the years.
          </p>
        </header>

        <section className="projects-grid">
          {projectsList.map((project) => (
            <article className="project-card" key={project.slug}>
              <div>
                <div className="project-card-top">
                  <span className="project-year">{project.date}</span>
                  {project.type && (
                    <span className="project-type">{project.type}</span>
                  )}
                </div>

                {project.url ? (
                  <a
                    className="project-card-title"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.name}
                  </a>
                ) : (
                  <Link className="project-card-title" to={project.writeup}>
                    {project.name}
                  </Link>
                )}

                <p className="project-card-desc">{project.tagline}</p>
              </div>

              <div className="project-card-bottom">
                {project.tags && (
                  <div className="chip-cloud">
                    {project.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-links">
                  {project.writeup && (
                    <Link
                      className="btn btn-secondary btn-sm"
                      to={project.writeup}
                    >
                      Article
                    </Link>
                  )}
                  {project.url && (
                    <a
                      className="btn btn-secondary btn-sm"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>GitHub</span>
                      <ExternalLinkIcon size={13} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
      </section>
    </div>
  )
}

Projects.Layout = Layout

export const Head = ({ location }) => (
  <SEO
    title="Projects"
    description="Open-source tools, custom themes, and web builds by Eric Liputra."
    pathname={location.pathname}
  />
)
