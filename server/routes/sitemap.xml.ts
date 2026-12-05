import { caseStudies, profile } from '../../app/data/site'

export default defineEventHandler((event) => {
  const paths = ['/', '/about', ...caseStudies.map(c => `/work/${c.slug}`)]
  const urls = paths.map(p => `  <url><loc>${profile.url}${p}</loc></url>`).join('\n')
  setHeader(event, 'content-type', 'application/xml')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
