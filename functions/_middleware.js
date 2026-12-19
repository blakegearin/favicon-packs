// faviconpacks.com is retired in favor of faviconpacks.blakegearin.com
// (domain-consolidation/04). Keep the redirect even after this Pages
// Function stops being the newest code, since the old domain's URL
// forward depends on it while the registration winds down.
export async function onRequest({ request, next }) {
  const url = new URL(request.url)

  if (url.hostname === 'faviconpacks.com') {
    url.hostname = 'faviconpacks.blakegearin.com'

    return Response.redirect(url.toString(), 301)
  }

  return next()
}
