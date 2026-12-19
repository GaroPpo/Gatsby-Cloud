import React from 'react'
import { graphql } from 'gatsby'

import { Layout } from '../components/Layout'
import { SEO } from '../components/SEO'
import { ContentImageLightbox } from '../components/ContentImageLightbox'
import {
  ExternalLinkIcon,
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from '../components/Icons'

const connectLinks = [
  {
    label: 'GitHub',
    url: 'https://www.github.com/GaroPpo/',
    icon: <GithubIcon size={15} />,
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ericliputra/',
    icon: <LinkedinIcon size={14} />,
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/EricLiputra/',
    icon: <InstagramIcon size={15} />,
  },
  {
    label: 'Facebook',
    url: 'https://www.facebook.com/EricLiputra/',
    icon: <FacebookIcon size={15} />,
  },
]

export default function PageTemplate({ data }) {
  const post = data.markdownRemark
  const { title } = post.frontmatter

  return (
    <article className="article-wrap">
        <div className="prose-container">
          <header className="article-header">
            <span className="section-kicker">Profile</span>
            <h1 className="article-title">{title}</h1>
            <div className="article-meta-bottom">
              <span>Makassar, South Sulawesi, Indonesia</span>
              <span>·</span>
              <span>IT Specialist &amp; Web Builder</span>
            </div>
          </header>

          <ContentImageLightbox html={post.html} />

          <section className="connect-box" aria-label="Connect">
            <h3>Let’s connect</h3>
            <p>
              Always happy to talk about IT systems, web development, esports
              history, or interesting collaborations.
            </p>
            <div className="project-links">
              {connectLinks.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  {item.icon}
                  <span>{item.label}</span>
                  <ExternalLinkIcon size={12} />
                </a>
              ))}
            </div>
          </section>
      </div>
    </article>
  )
}

PageTemplate.Layout = Layout

export const Head = ({ data, location }) => {
  const post = data.markdownRemark
  return (
    <SEO
      title={post.frontmatter.title}
      description={post.excerpt}
      pathname={location.pathname}
    />
  )
}

export const pageQuery = graphql`
  query PageBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      excerpt(pruneLength: 160)
      frontmatter {
        title
        slug
      }
    }
  }
`
