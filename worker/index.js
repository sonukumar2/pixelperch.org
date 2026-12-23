// Serves the static Astro build; on the real domain, forces https and redirects www to the apex.
const APEX = 'pixelperch.org';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isSite = url.hostname === APEX || url.hostname === `www.${APEX}`;
    if (isSite && (url.protocol === 'http:' || url.hostname !== APEX)) {
      url.protocol = 'https:';
      url.hostname = APEX;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
