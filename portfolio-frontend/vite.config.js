import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { profile } from './src/data/profile.js'
import { projects } from './src/data/projects.js'

// Builds the SEO bits that need the site's full address from profile.js, so
// the domain lives in exactly one place (profile.seo.siteUrl).
function siteMeta() {
  const siteUrl = (profile.seo.siteUrl || '').replace(/\/+$/, '')

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: profile.title,
    email: profile.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Noida', addressCountry: 'IN' },
    sameAs: [profile.social.github.url, profile.social.linkedin.url],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Greater Noida Institute of Technology (GNIOT)',
    },
    ...(siteUrl && { url: siteUrl }),
  }

  return {
    name: 'site-meta',

    transformIndexHtml() {
      const tags = [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(jsonLd),
          injectTo: 'head',
        },
      ]
      if (siteUrl) {
        const image = siteUrl + profile.seo.ogImage
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head' },
          { tag: 'meta', attrs: { name: 'twitter:image', content: image }, injectTo: 'head' },
        )
      }
      return tags
    },

    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (siteUrl) robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`)
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })

      if (!siteUrl) return
      const urls = ['/', ...projects.map((p) => `/projects/${p.slug}`)]
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map((u) => `  <url><loc>${siteUrl}${u}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}

export default defineConfig({
  plugins: [react(), siteMeta()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
        },
      },
    },
  },
})
