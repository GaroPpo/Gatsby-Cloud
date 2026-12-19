import React, { useMemo } from 'react'
import { Link } from 'gatsby'

import { ArrowRightIcon } from './Icons'
import { getFormattedDate } from '../utils/helpers'

export const Post = ({ node, prefix, compact = false }) => {
  const formattedDate = node.date ? getFormattedDate(node.date, compact) : ''
  const target = prefix
    ? `/${prefix}${node.slug.startsWith('/') ? '' : '/'}${node.slug}`
    : node.slug

  return (
    <Link to={target} className="post-row">
      <time className="post-row-date">{formattedDate}</time>

      <div className="post-row-main">
        <div className="post-row-title-line">
          <h3 className="post-row-title">{node.title}</h3>
          <span className="post-row-arrow">
            <ArrowRightIcon size={15} />
          </span>
        </div>

        {!compact && node.excerpt && (
          <p className="post-row-excerpt">{node.excerpt}</p>
        )}

        <div className="post-row-meta">
          {node.categories &&
            node.categories.map((cat) => (
              <span key={cat} className="chip chip-accent">
                {cat}
              </span>
            ))}
          {!compact &&
            node.tags &&
            node.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          {node.timeToRead && (
            <span className="post-row-reading">{node.timeToRead} min read</span>
          )}
        </div>
      </div>
    </Link>
  )
}

export const Posts = ({ data = [], showYears, prefix, compact = false }) => {
  const postsByYear = useMemo(() => {
    const collection = {}

    data.forEach((post) => {
      const year = post.date ? post.date.slice(-4) : 'Archive'
      collection[year] = [...(collection[year] || []), post]
    })

    return collection
  }, [data])

  const years = useMemo(
    () => Object.keys(postsByYear).sort((a, b) => Number(b) - Number(a)),
    [postsByYear]
  )

  if (showYears) {
    return years.map((year) => (
      <section key={year} className="year-group">
        <h2 className="year-heading">
          <span>{year}</span>
          <span className="year-count">
            {postsByYear[year].length}{' '}
            {postsByYear[year].length === 1 ? 'entry' : 'entries'}
          </span>
        </h2>
        <div className="post-list">
          {postsByYear[year].map((node) => (
            <Post
              key={node.id}
              node={node}
              prefix={prefix}
              compact={compact}
            />
          ))}
        </div>
      </section>
    ))
  }

  return (
    <div className="post-list">
      {data.map((node) => (
        <Post key={node.id} node={node} prefix={prefix} compact={compact} />
      ))}
    </div>
  )
}
