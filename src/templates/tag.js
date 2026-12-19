import React, { useMemo } from 'react'
import { Link, graphql } from 'gatsby'

import { Layout } from '../components/Layout'
import { SEO } from '../components/SEO'
import { Posts } from '../components/Posts'
import { ArrowLeftIcon } from '../components/Icons'
import { getSimplifiedPosts } from '../utils/helpers'

export default function TagTemplate({ data, pageContext }) {
  const { tag } = pageContext
  const posts = data.allMarkdownRemark.edges
  const totalCount = data.allMarkdownRemark.totalCount
  const simplifiedPosts = useMemo(() => getSimplifiedPosts(posts), [posts])

  return (
    <div className="container">
        <header className="page-header page-header-bordered">
          <Link to="/blog/" className="back-link">
            <ArrowLeftIcon size={14} />
            <span>All writing</span>
          </Link>
          <span className="section-kicker">Tag</span>
          <h1 className="page-title">#{tag}</h1>
          <p className="page-subtitle">
            {totalCount} {totalCount === 1 ? 'article' : 'articles'} tagged with{' '}
            #{tag}.
          </p>
        </header>

      <Posts data={simplifiedPosts} showYears />
    </div>
  )
}

TagTemplate.Layout = Layout

export const Head = ({ pageContext, location }) => (
  <SEO
    title={`#${pageContext.tag}`}
    description={`Articles tagged with ${pageContext.tag}`}
    pathname={location.pathname}
  />
)

export const pageQuery = graphql`
  query TagPage($tag: String) {
    allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { tags: { in: [$tag] } } }
    ) {
      totalCount
      edges {
        node {
          id
          timeToRead
          excerpt(pruneLength: 160)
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
