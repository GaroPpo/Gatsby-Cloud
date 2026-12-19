import React, { useMemo } from 'react'
import { Link, graphql } from 'gatsby'

import { Layout } from '../components/Layout'
import { SEO } from '../components/SEO'
import { Posts } from '../components/Posts'
import { ArrowLeftIcon } from '../components/Icons'
import { getSimplifiedPosts } from '../utils/helpers'

export default function CategoryTemplate({ data, pageContext }) {
  const { category } = pageContext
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
          <span className="section-kicker">Category</span>
          <h1 className="page-title">{category}</h1>
          <p className="page-subtitle">
            {totalCount} {totalCount === 1 ? 'article' : 'articles'} filed under{' '}
            {category}.
          </p>
        </header>

      <Posts data={simplifiedPosts} showYears />
    </div>
  )
}

CategoryTemplate.Layout = Layout

export const Head = ({ pageContext, location }) => (
  <SEO
    title={pageContext.category}
    description={`Articles in category: ${pageContext.category}`}
    pathname={location.pathname}
  />
)

export const pageQuery = graphql`
  query CategoryPage($category: String) {
    allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { categories: { in: [$category] } } }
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
            title
            date(formatString: "DD MMMM YYYY")
            tags
            categories
          }
        }
      }
    }
  }
`
