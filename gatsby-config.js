const netlifyAdapter = require('gatsby-adapter-netlify').default

module.exports = {
  trailingSlash: 'always',
  adapter: netlifyAdapter({
    excludeDatastoreFromEngineFunction: false,
    imageCDN: false,
  }),
  siteMetadata: {
    title: 'Eric Liputra',
    author: {
      name: 'Eric Liputra',
    },
    pathPrefix: '/',
    siteUrl: 'https://www.ericliputra.com',
    description:
      'IT professional and software developer based in Makassar, Indonesia, leading IT operations at RS Stella Maris Makassar across software engineering, infrastructure, and healthcare technology.',
    logo: 'https://www.ericliputra.com/logo.png',
  },
  plugins: [
    // ===================================================================================
    // Meta & Manifest
    // ===================================================================================
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Eric Liputra',
        short_name: 'Eric Liputra',
        description:
          'IT professional and software developer based in Makassar, Indonesia, leading IT operations at RS Stella Maris Makassar.',
        start_url: '/',
        background_color: '#fafaf8',
        theme_color: '#4338ca',
        display: 'minimal-ui',
        icon: 'static/logo.png',
      },
    },

    // ===================================================================================
    // Images & Filesystem
    // ===================================================================================
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'posts',
        path: `${__dirname}/content/`,
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'assets',
        path: `${__dirname}/static/`,
      },
    },

    // ===================================================================================
    // Markdown
    // ===================================================================================
    {
      resolve: 'gatsby-transformer-remark',
      options: {
        plugins: [
          {
            resolve: 'gatsby-remark-images-grid',
            options: {
              className: 'memorable-moments-grid',
              gridGap: '1rem',
              margin: '1.5rem 0 2rem',
            },
          },
          'gatsby-remark-autolink-headers',
          {
            resolve: 'gatsby-remark-images',
            options: {
              maxWidth: 900,
              linkImagesToOriginal: false,
              backgroundColor: 'transparent',
            },
          },
          {
            resolve: 'gatsby-remark-prismjs',
            options: {
              classPrefix: 'language-',
              inlineCodeMarker: null,
              aliases: {},
              showLineNumbers: false,
              noInlineHighlight: false,
              prompt: {
                user: 'root',
                host: 'localhost',
                global: true,
              },
            },
          },
        ],
      },
    },
  ],
}
