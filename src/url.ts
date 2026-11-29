/** Prefixes a site path with the base path, e.g. url('number-theory/') → '/number-theory/'. Keeps links working if a base path is ever set. */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
