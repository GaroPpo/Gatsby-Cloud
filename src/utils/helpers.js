export function getSimplifiedPosts(posts, options = {}) {
  return posts.map((post) => ({
    id: post.node.id,
    date: post.node.frontmatter.date,
    slug: post.node.fields.slug,
    tags: post.node.frontmatter.tags || [],
    categories: post.node.frontmatter.categories || [],
    title: options.shortTitle
      ? post.node.frontmatter.shortTitle
      : post.node.frontmatter.title,
    description: post.node.frontmatter.description,
    excerpt: post.node.excerpt,
    timeToRead: post.node.timeToRead,
  }))
}

export function getTaxonomyFromPosts(posts, taxonomy) {
  return posts
    .reduce((acc, post) => {
      return [...new Set([...acc, ...(post[taxonomy] || [])])]
    }, [])
    .sort()
}

export function slugify(string) {
  return (
    string &&
    `${string}`
      .match(
        /[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g
      )
      .map((x) => x.toLowerCase())
      .join('-')
  )
}

export function capitalize(string) {
  return string.charAt(0).toUpperCase() + string.slice(1)
}

export function getFormattedDate(date, compact = false) {
  if (!date) return ''
  const parts = date.split(' ')
  if (parts.length < 3) return date

  const day = parts[0].replace(/^0/, '')
  const month = parts[1].slice(0, 3)
  const year = parts[2]

  return compact ? `${month} ${year}` : `${month} ${day}, ${year}`
}
