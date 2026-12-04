/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 1600 ajouté aux largeurs par défaut : le téléphone de référence (photo du bloc 1 sur 880 px,
  // densité 1,75) reçoit 1 600 px au lieu de 1 920 (mise à jour n°1, 18/10/2026).
  // AVIF d'abord (même netteté, ~40 % plus léger que le WebP), WebP pour les navigateurs anciens
  // (vitesse sur téléphone, 18/10/2026).
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920, 2048, 3840],
  },
  // 04/12/2026 : nouveau partenaire BJR Plomberie Chauffage, gaz seulement. Les quatre pages qu'il
  // ne fait pas (contenu gardé dans content/services-retires/) renvoient vers la page la plus
  // proche de ce que cherchaient leurs visiteurs (Search Console 90 jours : surtout le chauffe-eau
  // et la chaudière).
  async redirects() {
    return [
      { source: '/services/depannage-chaudiere-fioul', destination: '/services/depannage-chaudiere-gaz', permanent: true },
      { source: '/services/depannage-chauffage-electrique', destination: '/services/depannage-ballon-eau-chaude', permanent: true },
      { source: '/services/depannage-pompe-chaleur', destination: '/services/depannage-ballon-eau-chaude', permanent: true },
      { source: '/services/climatisation-reversible', destination: '/services/remplacement-chaudiere', permanent: true },
    ]
  },
}
module.exports = nextConfig
