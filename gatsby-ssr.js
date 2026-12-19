const React = require('react')

export function wrapPageElement({ element, props }) {
  const Layout = element.type.Layout ?? React.Fragment

  return <Layout {...props}>{element}</Layout>
}

export function onRenderBody({ setPreBodyComponents, setHtmlAttributes }) {
  setHtmlAttributes({ lang: 'en' })
  setPreBodyComponents([
    <script
      key="theme-init"
      dangerouslySetInnerHTML={{
        __html: `
(function() {
  try {
    var saved = window.localStorage.getItem('theme');
    var theme = (saved === 'dark' || saved === 'light') ? saved : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
        `.trim(),
      }}
    />,
  ])
}
