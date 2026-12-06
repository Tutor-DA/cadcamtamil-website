/** Site-relative link that also works when the site is served from a sub-path
 *  (e.g. https://tutor-da.github.io/cadcamtamil-website/ before the domain switch). */
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
export const link = (path) => (path.startsWith('/') ? BASE + path : path);
