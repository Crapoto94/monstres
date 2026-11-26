/**
 * Ajoute la version de l'application (`__APP_VERSION__`) en paramètre `?v=`
 * à l'URL d'un asset statique.
 *
 * Pourquoi : un reverse-proxy amont peut mettre en cache une réponse 502
 * (par exemple un asset demandé pendant le redémarrage des conteneurs lors
 * d'un déploiement), et resservir cette erreur pour l'URL exacte jusqu'à
 * expiration du cache. Comme la clé de cache inclut la query string, changer
 * `?v=` à chaque version déployée force une nouvelle entrée et l'origine est
 * réinterrogée — l'image cassée réapparaît sans purge manuelle du proxy.
 */
export function versionedAssetUrl(path: string): string {
  const separator = path.includes('?') ? '&' : '?'
  return `${path}${separator}v=${__APP_VERSION__}`
}
