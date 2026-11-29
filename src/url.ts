/** Prefixes a site path with the base path, e.g. url('number-theory/') → '/CafeEpsilon/number-theory/'. */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
