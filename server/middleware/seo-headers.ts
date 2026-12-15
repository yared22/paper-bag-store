export default defineEventHandler((event) => {
  const { pathname } = getRequestURL(event)

  if (pathname.startsWith('/api/')) {
    setResponseHeader(event, 'X-Robots-Tag', 'noindex')
  }
})
