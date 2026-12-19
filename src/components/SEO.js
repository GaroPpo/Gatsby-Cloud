import React from 'react'
import { getSrc } from 'gatsby-plugin-image'

import favicon from '../assets/favicon.png'
import config from '../utils/config'

export const SEO = ({
  title: customTitle,
  description: customDescription,
  customDescription: legacyDescription,
  postNode,
  postPath,
  postSEO,
  pathname,
}) => {
  const siteUrl = config.siteUrl.replace(/\/$/, '')
  let title = customTitle
    ? `${customTitle} | ${config.siteTitle}`
    : config.siteTitle
  let description = customDescription || legacyDescription || config.description
  let image = `${siteUrl}${config.siteLogo}`
  let url = `${siteUrl}${pathname || postPath || '/'}`

  if (postSEO && postNode) {
    const postMeta = postNode.frontmatter
    title = `${postMeta.title} | ${config.siteTitle}`
    description = postNode.excerpt || description

    const thumbnailSrc = postMeta.thumbnail ? getSrc(postMeta.thumbnail) : null
    if (thumbnailSrc) {
      image = thumbnailSrc.startsWith('http')
        ? thumbnailSrc
        : `${siteUrl}${thumbnailSrc}`
    }

    url = `${siteUrl}${postPath || postNode.fields?.slug || '/'}`
  }

  const schemaOrgJSONLD = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      url: siteUrl,
      name: config.siteTitle,
      alternateName: config.siteTitle,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: config.siteTitle,
      url: siteUrl,
      jobTitle: config.role,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Makassar',
        addressCountry: 'ID',
      },
      sameAs: Object.values(config.social),
      worksFor: {
        '@type': 'Organization',
        name: config.organization,
      },
    },
  ]

  if (postSEO && postNode) {
    schemaOrgJSONLD.push(
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            item: {
              '@id': url,
              name: postNode.frontmatter.title,
              image,
            },
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        url,
        name: postNode.frontmatter.title,
        headline: postNode.frontmatter.title,
        image: {
          '@type': 'ImageObject',
          url: image,
        },
        description,
      }
    )
  }

  return (
    <>
      <title>{title}</title>
      <link rel="icon" type="image/png" href={favicon} />
      <link rel="canonical" href={url} />
      <meta name="description" content={description} />
      <meta name="image" content={image} />
      <meta name="theme-color" content="#fafaf8" />

      <script type="application/ld+json">
        {JSON.stringify(schemaOrgJSONLD)}
      </script>

      <meta property="og:url" content={url} />
      <meta property="og:type" content={postSEO ? 'article' : 'website'} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  )
}
