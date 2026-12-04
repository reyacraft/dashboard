import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { appConfig, siteDescription } from './src/config/app.config.js'

export default defineConfig(({ mode }) => {
  const pagesDemo = mode === 'pages'
  const title = `${appConfig.businessName} — ${pagesDemo ? 'Demo katalog buket' : 'Buket bunga & hadiah'}`
  const canonical = !pagesDemo && appConfig.siteUrl ? new URL(appConfig.siteUrl) : null
  if (canonical && !canonical.pathname.endsWith('/')) canonical.pathname += '/'

  return {
    // Relative paths work at both / and /repository/ on static hosting.
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'florist-metadata',
        transformIndexHtml() {
          const tags = [
            { tag: 'title', children: title },
            { tag: 'meta', attrs: { name: 'description', content: siteDescription } },
            { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
            { tag: 'meta', attrs: { property: 'og:title', content: title } },
            { tag: 'meta', attrs: { property: 'og:description', content: siteDescription } },
            { tag: 'meta', attrs: { property: 'og:locale', content: 'id_ID' } },
          ]

          if (canonical) {
            tags.push(
              { tag: 'link', attrs: { rel: 'canonical', href: canonical.href } },
              { tag: 'meta', attrs: { property: 'og:url', content: canonical.href } },
              { tag: 'meta', attrs: { property: 'og:image', content: new URL('assets/hero.webp', canonical).href } },
              { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Buket mawar dan peony bernuansa merah muda' } },
            )
          }

          return tags
        },
      },
    ],
  }
})
