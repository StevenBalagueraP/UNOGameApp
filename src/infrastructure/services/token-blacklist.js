const blacklist = new Set();

export function addTokenToBlacklist(token) {
  blacklist.add(token);
}

export function isTokenBlacklisted(token) {
  return blacklist.has(token);
}
