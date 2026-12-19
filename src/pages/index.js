import React, { useMemo } from 'react'
import { Link, graphql } from 'gatsby'

import { Layout } from '../components/Layout'
import { SEO } from '../components/SEO'
import { Posts } from '../components/Posts'
import {
  ArrowRightIcon,
  BookOpenIcon,
  ExternalLinkIcon,
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MapPinIcon,
  SparkIcon,
  TerminalIcon,
} from '../components/Icons'
import { projectsList } from '../data/projectsList'
import { careerTimeline } from '../data/timeline'
import { toolkitCategories } from '../data/toolkit'
import { getSimplifiedPosts } from '../utils/helpers'

export default function Index({ data }) {
  const latest = data.latest.edges
  const totalPosts = data.allPosts.totalCount
  const simplifiedLatest = useMemo(() => getSimplifiedPosts(latest), [latest])
  const featuredProjects = useMemo(
    () => projectsList.filter((project) => project.highlight),
    []
  )
  const publicProjects = projectsList.filter((project) => project.public).length

  return (
    <>
      {/* Editorial Hero */}
      <section className="hero-band">
        <div className="container hero-layout">
          <div className="hero-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            <MapPinIcon size={13} />
            <span>
              Makassar, Indonesia · Head of IT &amp; Software Developer
            </span>
          </div>

          <div className="hero-top-row">
            <div className="hero-copy">
              <h1 className="hero-title">
                Hey, I’m <em>Eric Liputra</em>.
              </h1>
              <p className="hero-lead">
                I’m an IT professional and software developer based in Makassar,
                Indonesia, currently leading IT operations at RS Stella Maris
                Makassar. My work spans reliable systems, infrastructure,
                software, and technology for healthcare and business operations.
                This is my digital home: things I’ve built, lessons I’ve learned,
                and ideas I’m exploring.
              </p>

              <div className="hero-cta-row">
                <Link to="/blog/" className="btn btn-primary">
                  <span>Read the blog</span>
                  <ArrowRightIcon size={15} />
                </Link>
                <Link to="/about/" className="btn btn-secondary">
                  About my journey
                </Link>

                <div className="hero-socials" aria-label="Social links">
                  <a
                    href="https://www.github.com/GaroPpo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                    aria-label="GitHub"
                  >
                    <GithubIcon size={17} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ericliputra/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={16} />
                  </a>
                  <a
                    href="https://www.instagram.com/EricLiputra/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                    aria-label="Instagram"
                  >
                    <InstagramIcon size={17} />
                  </a>
                  <a
                    href="https://www.facebook.com/EricLiputra/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-link"
                    aria-label="Facebook"
                  >
                    <FacebookIcon size={17} />
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-avatar-wrap">
              <img
                src="https://avatars.githubusercontent.com/u/17180240?v=4"
                alt="Portrait of Eric Liputra"
                className="hero-avatar"
                width="124"
                height="124"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bento Highlights */}
      <section className="home-section" aria-label="Highlights">
        <div className="container">
          <div className="bento-grid">
            <article className="bento-card bento-span-7">
              <div className="bento-label">
                <TerminalIcon size={13} />
                <span>Featured Build</span>
              </div>

              <div>
                <h2 className="bento-spotlight-title">
                  MySQL Backup &amp; Restore in VB.NET
                </h2>
                <p className="bento-spotlight-desc">
                  Built for real point-of-sale clients who needed safe database
                  backups without touching phpMyAdmin.
                </p>
              </div>

              <div className="bento-spotlight-code" aria-hidden="true">
                <span className="prompt">$</span>mysqldump -u root --single-transaction pos_db &gt; backup.sql
              </div>

              <div className="bento-spotlight-footer">
                <div className="project-links">
                  <Link
                    to="/mysql-backup-restore-using-vbnet-and-mysqldump/"
                    className="btn btn-secondary btn-sm"
                  >
                    Read article
                  </Link>
                  <a
                    href="https://github.com/GaroPpo/Backup-Restore-MySQL-Using-VB.Net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <span>GitHub</span>
                    <ExternalLinkIcon size={13} />
                  </a>
                </div>
                <span className="project-year">2017 · VB.NET</span>
              </div>
            </article>

            <article className="bento-card bento-span-5">
              <div className="bento-label">
                <SparkIcon size={13} />
                <span>Focus &amp; Toolkit</span>
              </div>
              <div className="toolkit-list">
                {toolkitCategories.map((item) => (
                  <div className="toolkit-row" key={item.category}>
                    <span className="toolkit-category">{item.category}</span>
                    <span>{item.items}</span>
                  </div>
                ))}
              </div>
              <p className="bento-clock-sub" style={{ margin: 0 }}>
                A practical mix of software, infrastructure, healthcare systems,
                and operations.
              </p>
            </article>

            <article className="bento-card bento-span-7">
              <div className="bento-label">
                <span>Philosophy</span>
              </div>
              <blockquote className="bento-quote">
                “You will never regret working hard because hard work always
                pays off.”
              </blockquote>
              <span className="bento-quote-author">
                — Notes from building my first WordPress theme, 2017
              </span>
            </article>

            <article className="bento-card bento-span-5">
              <div className="bento-label">
                <BookOpenIcon size={13} />
                <span>At a Glance</span>
              </div>
              <div className="bento-stats">
                <div className="stat-item">
                  <span className="stat-value">{totalPosts}</span>
                  <span className="stat-label">Notes</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{publicProjects}</span>
                  <span className="stat-label">Public projects</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">2011</span>
                  <span className="stat-label">Started learning</span>
                </div>
              </div>
              <Link to="/blog/" className="btn-ghost-link">
                <span>Browse archive</span>
                <ArrowRightIcon size={14} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Latest Writing */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Writing</span>
              <h2 className="section-title">Latest Notes &amp; Tutorials</h2>
            </div>
            <Link to="/blog/" className="btn-ghost-link">
              <span>View all</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>

          <Posts data={simplifiedLatest} compact />
        </div>
      </section>

      {/* Selected Projects */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Work</span>
              <h2 className="section-title">Selected Projects</h2>
            </div>
            <Link to="/project/" className="btn-ghost-link">
              <span>All projects</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>

          <div className="projects-grid">
            {featuredProjects.map((project) => (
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
          </div>
        </div>
      </section>

      {/* Compact Career Timeline */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Journey</span>
              <h2 className="section-title">Career Timeline</h2>
            </div>
            <Link to="/about/" className="btn-ghost-link">
              <span>Full story</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>

          <div className="timeline">
            {careerTimeline.map((entry) => (
              <div
                key={`${entry.period}-${entry.role}`}
                className={`timeline-item${entry.current ? ' is-current' : ''}`}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-header">
                  <span className="timeline-year">{entry.period}</span>
                  <h3 className="timeline-role">{entry.role}</h3>
                  <span className="timeline-org">· {entry.org}</span>
                </div>
                <span className="timeline-type">{entry.type}</span>
                <p className="timeline-desc">{entry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

Index.Layout = Layout

export const Head = ({ location }) => <SEO pathname={location.pathname} />

export const pageQuery = graphql`
  query IndexQuery {
    allPosts: allMarkdownRemark(
      filter: { frontmatter: { template: { eq: "post" } } }
    ) {
      totalCount
    }
    latest: allMarkdownRemark(
      limit: 6
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { template: { eq: "post" } } }
    ) {
      edges {
        node {
          id
          timeToRead
          excerpt(pruneLength: 140)
          fields {
            slug
          }
          frontmatter {
            date(formatString: "DD MMMM YYYY")
            title
            tags
            categories
          }
        }
      }
    }
  }
`
