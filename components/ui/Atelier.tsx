import { siteConfig } from '@/config/site.config'

/**
 * Atelier de l'entreprise (kickoff Rémy du 30/11/2026, modèle sos-chauffage-reims.fr). Tout lit
 * `siteConfig.atelier` : vide = rien. Ni note, ni lien, ni date, ni nom : seulement « Notre
 * atelier » et la rue. Jamais au bloc 1, jamais dans les données structurées.
 */
export const atelier = siteConfig.atelier

/** « rue de Besançon, Beure » */
export function texteAdresse(): string | null {
  return atelier ? `${atelier.rue}, ${atelier.ville}` : null
}

/** Repère dessiné : une épingle dont le cœur est une petite flamme (le métier). */
export function RepereAtelier({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 20" className={className} aria-hidden="true" focusable="false">
      <path
        d="M8 19.2c-.3 0-.6-.2-.8-.4C4.6 15.6 1.5 11.6 1.5 7.9a6.5 6.5 0 0 1 13 0c0 3.7-3.1 7.7-5.7 10.9-.2.2-.5.4-.8.4Z"
        fill="currentColor"
        opacity=".95"
      />
      <path
        d="M8.2 3.6c.2 1.3 1.6 2 1.9 3.6.3 1.6-.8 3.1-2.2 3.1-1.3 0-2.2-1-2.1-2.3 0-.8.5-1.4.9-1.8 0 .7.3 1.1.7 1.2-.3-1.4.2-2.8.8-3.8Z"
        fill="#fff"
      />
    </svg>
  )
}
