import React, { useEffect, useMemo, useRef, useState } from 'react'
import { graphql } from 'gatsby'

import { Layout } from '../components/Layout'
import { Posts } from '../components/Posts'
import { SEO } from '../components/SEO'
import { CloseIcon, SearchIcon } from '../components/Icons'
import { getSimplifiedPosts, getTaxonomyFromPosts } from '../utils/helpers'

function scorePost(post, terms) {
  let score = 0
  const title = (post.title || '').toLowerCase()
  const tags = (post.tags || []).join(' ').toLowerCase()
  const categories = (post.categories || []).join(' ').toLowerCase()
  const excerpt = (post.excerpt || '').toLowerCase()
  const body = (post.rawMarkdownBody || '').toLowerCase()

  for (const term of terms) {
    let matched = false
    if (title.includes(term)) {
      score += 8
      matched = true
    }
    if (tags.includes(term)) {
      score += 5
      matched = true
    }
    if (categories.includes(term)) {
      score += 4
      matched = true
    }
    if (excerpt.includes(term)) {
      score += 2
      matched = true
    }
    if (body.includes(term)) {
      score += 1
      matched = true
    }
    if (!matched) return 0
  }

  return score
}

export default function Blog({ data }) {
  const posts = data.posts.edges
  const simplifiedPosts = useMemo(
    () =>
      getSimplifiedPosts(posts).map((post, index) => ({
        ...post,
        rawMarkdownBody: posts[index].node.rawMarkdownBody,
      })),
    [posts]
  )
  const categories = useMemo(
    () => getTaxonomyFromPosts(simplifiedPosts, 'categories'),
    [simplifiedPosts]
  )
  const tags = useMemo(
    () => getTaxonomyFromPosts(simplifiedPosts, 'tags'),
    [simplifiedPosts]
  )

  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTag, setSelectedTag] = useState('All')
  const inputRef = useRef(null)

  // Press "/" to focus search, "Escape" to clear when focused
  useEffect(() => {
    const onKeyDown = (event) => {
      const tagName = event.target?.tagName
      const isTyping =
        tagName === 'INPUT' ||
        tagName === 'TEXTAREA' ||
        event.target?.isContentEditable

      if (event.key === '/' && !isTyping) {
        event.preventDefault()
        inputRef.current?.focus()
      } else if (
        event.key === 'Escape' &&
        document.activeElement === inputRef.current
      ) {
        if (query) {
          setQuery('')
        } else {
          inputRef.current?.blur()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [query])

  const filteredPosts = useMemo(() => {
    const terms = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)

    const filtered = simplifiedPosts.filter((post) => {
      if (
        selectedCategory !== 'All' &&
        !post.categories.includes(selectedCategory)
      ) {
        return false
      }

      if (selectedTag !== 'All' && !post.tags.includes(selectedTag)) {
        return false
      }

      return true
    })

    if (terms.length === 0) {
      return filtered
    }

    return filtered
      .map((post) => ({ post, score: scorePost(post, terms) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.post)
  }, [query, selectedCategory, selectedTag, simplifiedPosts])

  const hasFilters =
    query.trim() !== '' || selectedCategory !== 'All' || selectedTag !== 'All'

  const resetFilters = () => {
    setQuery('')
    setSelectedCategory('All')
    setSelectedTag('All')
  }

  return (
    <div className="container">
      <header className="page-header">
        <span className="section-kicker">Writing</span>
        <h1 className="page-title">Blog</h1>
        <p className="page-subtitle">
          Notes, tutorials, and documentation from building software,
          customizing websites, and navigating a career in IT.
        </p>
      </header>

      <section className="search-panel" aria-label="Search and filter posts">
        <div className="search-input-wrap">
          <span className="search-icon">
            <SearchIcon size={16} />
          </span>
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles, topics, or keywords..."
            aria-label="Search blog posts"
          />
          {query ? (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
            >
              <CloseIcon size={15} />
            </button>
          ) : (
            <span className="search-kbd" aria-hidden="true">
              /
            </span>
          )}
        </div>

        <div className="filter-row">
          <div className="filter-pills" role="group" aria-label="Categories">
            <button
              type="button"
              className={`filter-pill${
                selectedCategory === 'All' ? ' is-active' : ''
              }`}
              onClick={() => setSelectedCategory('All')}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill${
                  selectedCategory === category ? ' is-active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <span className="filter-status">
            Showing {filteredPosts.length} of {simplifiedPosts.length}
          </span>
        </div>

        {tags.length > 0 && (
          <div className="filter-tag-row" role="group" aria-label="Tags">
            <span className="filter-tag-label">Tags</span>
            <button
              type="button"
              className={`filter-pill${
                selectedTag === 'All' ? ' is-active' : ''
              }`}
              onClick={() => setSelectedTag('All')}
            >
              Any
            </button>
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`filter-pill${
                  selectedTag === tag ? ' is-active' : ''
                }`}
                onClick={() => setSelectedTag(tag)}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </section>

      {filteredPosts.length > 0 ? (
        <Posts data={filteredPosts} showYears />
      ) : (
        <div className="empty-state">
          <h3>No matching articles</h3>
          <p>
            Try a different keyword or reset the active filters to browse
            everything.
          </p>
          {hasFilters && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={resetFilters}
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  )
}

Blog.Layout = Layout

export const Head = ({ location }) => (
  <SEO
    title="Blog"
    description="Notes, tutorials, and reflections from building software and working in IT."
    pathname={location.pathname}
  />
)

export const blogQuery = graphql`
  query BlogQuery {
    posts: allMarkdownRemark(
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { template: { eq: "post" } } }
    ) {
      edges {
        node {
          id
          timeToRead
          excerpt(pruneLength: 160)
          rawMarkdownBody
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
