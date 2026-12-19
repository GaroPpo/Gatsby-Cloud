import React from 'react'
import { Link } from 'gatsby'

import { Layout } from '../components/Layout'
import { SEO } from '../components/SEO'
import { ExternalLinkIcon } from '../components/Icons'
import { projectCategories, projectsList } from '../data/projectsList'

export default function Projects() {
  return (
    <div className="container">
        <header className="page-header page-header-bordered">
          <span className="section-kicker">Work</span>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">
          Selected work and representative areas across healthcare technology,
          software, infrastructure, and networking. Internal work is described
          at a high level to protect organizational and operational details.
          </p>
        </header>

        {projectCategories.map((category) => (
          <section className="project-category-section" key={category.id}>
            <header className="section-header">
              <div>
                <span className="section-kicker">Selected work</span>
                <h2 className="section-title">{category.title}</h2>
                <p className="page-subtitle">{category.description}</p>
              </div>
            </header>
            <div className="projects-grid">
          {projectsList.filter((item) => item.category === category.id).map((project) => (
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
                ) : project.writeup ? (
                  <Link className="project-card-title" to={project.writeup}>
                    {project.name}
                  </Link>
                ) : (
                  <h3 className="project-card-title">{project.name}</h3>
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
                  {project.statusLabel && (
                    <span className="project-status">{project.statusLabel}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
            </div>
          </section>
        ))}
    </div>
  )
}

Projects.Layout = Layout

export const Head = ({ location }) => (
  <SEO
    title="Projects"
    description="Selected healthcare technology, software, infrastructure, and networking work by Eric Liputra."
    pathname={location.pathname}
  />
)
