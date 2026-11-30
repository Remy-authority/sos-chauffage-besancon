import type { Metadata } from 'next'
import { siteConfig } from '@/config/site.config'
import { buildMetadata } from '@/lib/seo'
import { LegalPage } from '@/components/layout/LegalPage'

export const metadata: Metadata = buildMetadata({
  title: 'Cookies du site SOS Chauffage Besançon, ce qui est déposé',
  description: `Quels cookies le site ${siteConfig.businessName} dépose sur votre appareil, à quoi ils servent et comment les refuser depuis votre navigateur.`,
  path: '/politique-cookies',
  noindex: true,
})

export default function PolitiqueCookies() {
  return (
    <LegalPage
      title="Politique de cookies"
      subtitle="Vous lisez nos conseils chauffage sans être suivi par une régie publicitaire."
    >
      <section>
        <h2>Qu&apos;est-ce qu&apos;un cookie</h2>
        <p>
          Un cookie est un court fichier que le navigateur garde sur votre appareil quand vous
          visitez un site. Il sert par exemple à retenir une préférence ou à faire tourner une
          fonction technique.
        </p>
      </section>
      <section>
        <h2>Cookies utilisés sur ce site</h2>
        <p>
          Rien n&apos;est déposé dans votre navigateur au-delà de ce qu&apos;exige l&apos;affichage des pages.
          <strong> Aucun cookie publicitaire, aucun traceur tiers, aucune mesure d&apos;audience</strong>{' '}
          n&apos;est utilisé en l&apos;état.
        </p>
      </section>
      <section>
        <h2>Gérer les cookies</h2>
        <p>
          Chrome, Firefox, Safari et Edge savent tous refuser un cookie, ou vous alerter avant son dépôt, depuis leurs paramètres. La navigation sur le site reste possible.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Pour toute question sur ce point :{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </section>
    </LegalPage>
  )
}
