import React from 'react'
import { Link, graphql } from 'gatsby'
import { GatsbyImage, getImage } from 'gatsby-plugin-image'

import { Layout } from '../components/Layout'
import { SEO } from '../components/SEO'
import { ArrowLeftIcon, ArrowRightIcon, ClockIcon } from '../components/Icons'
import { slugify } from '../utils/helpers'

export default function PostTemplate({ data, pageContext }) {
  const post = data.markdownRemark
  const { title, date, thumbnail, categories = [], tags = [] } = post.frontmatter
  const { previous, next } = pageContext || {}
  const featuredImage = thumbnail ? getImage(thumbnail) : null

  return (
    <article className="article-wrap">
        <div className="prose-container">
          <Link to="/blog/" className="back-link">
            <ArrowLeftIcon size={14} />
            <span>Back to writing</span>
          </Link>

          <header className="article-header">
            {categories && categories.length > 0 && (
              <div className="article-meta-top">
                {categories.map((category) => (
                  <Link
                    key={category}
                    to={`/categories/${slugify(category)}/`}
                    className="chip chip-accent"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            )}

            <h1 className="article-title">{title}</h1>

            <div className="article-meta-bottom">
              <time>{date}</time>
              {post.timeToRead && (
                <span className="article-meta-item">
                  <ClockIcon size={13} />
                  <span>{post.timeToRead} min read</span>
                </span>
              )}
            </div>
          </header>

          {featuredImage && (
            <div className="article-featured-image">
              <GatsbyImage image={featuredImage} alt={title} />
            </div>
          )}

          <div
            id={post.fields.slug}
            className="post-content"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {tags && tags.length > 0 && (
            <div className="article-tags-footer">
              <span className="filter-tag-label">Tagged</span>
              {tags.map((tag) => (
                <Link key={tag} to={`/tags/${slugify(tag)}/`} className="chip">
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {(previous || next) && (
            <nav className="post-nav-grid" aria-label="Adjacent articles">
              {previous ? (
                <Link to={previous.fields.slug} className="post-nav-card">
                  <span className="post-nav-label">
                    <ArrowLeftIcon size={13} />
                    <span>Previous</span>
                  </span>
                  <span className="post-nav-title">
                    {previous.frontmatter.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next && (
                <Link to={next.fields.slug} className="post-nav-card is-next">
                  <span className="post-nav-label">
                    <span>Next</span>
                    <ArrowRightIcon size={13} />
                  </span>
                  <span className="post-nav-title">
                    {next.frontmatter.title}
                  </span>
                </Link>
              )}
            </nav>
          )}
      </div>
    </article>
  )
}

PostTemplate.Layout = Layout

export const Head = ({ data }) => {
  const post = data.markdownRemark
  return <SEO postPath={post.fields.slug} postNode={post} postSEO />
}

export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      excerpt
      timeToRead
      fields {
        slug
      }
      frontmatter {
        title
        date(formatString: "DD MMMM YYYY")
        tags
        categories
        thumbnail {
          childImageSharp {
            gatsbyImageData(width: 900, placeholder: BLURRED)
          }
        }
      }
    }
  }
`
