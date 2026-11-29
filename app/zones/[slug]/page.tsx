import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { getServices, getZone, getZones } from '@/lib/content'
import { buildMetadata, jsonLdScript, zoneJsonLd } from '@/lib/seo'
import { paragraphesCourts } from '@/lib/text'
import { ALTS_BLOC1, titreBloc1 } from '@/lib/bloc1-pages'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Faq } from '@/components/ui/Faq'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { BlocUnPage } from '@/components/sections/BlocUnPage'
import { PrestationsEmpilees } from '@/components/sections/PrestationsEmpilees'
import { CarteCommunes } from '@/components/sections/CarteGrandBesancon'
import { FormulaireFin } from '@/components/sections/FormulaireFin'
import { CorpsEnBandes } from '@/components/sections/CorpsEnBandes'

export const dynamicParams = false

export function generateStaticParams() {
  return getZones().map((z) => ({ slug: z.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const zone = getZone(params.slug)
  if (!zone) return {}
  return buildMetadata({
    title: zone.metaTitle,
    description: zone.metaDescription,
    path: `/zones/${zone.slug}`,
  })
}

/**
 * Page d'une commune (kickoff Rémy du 30/11/2026) : le bloc 1 de l'accueil (photo de LA commune,
 * `public/bloc1/<slug>-*.webp`, et le formulaire en haut), puis les prestations en cartes fixes,
 * puis le texte de la commune mot pour mot et ouvert, les communes voisines avec la carte, une
 * seule FAQ et le formulaire de fin.
 */
export default function ZonePage({ params }: { params: { slug: string } }) {
  const zone = getZone(params.slug)
  if (!zone) notFound()

  const communes = getZones()
  const cle = `zone/${zone.slug}`

  // Maillage : les prestations les plus demandées sur une commune résidentielle.
  const prestations = getServices().filter((s) =>
    [
      'depannage-chaudiere-gaz',
      'depannage-chaudiere-fioul',
      'entretien-annuel-chaudiere',
      'depannage-ballon-eau-chaude',
    ].includes(s.slug),
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(zoneJsonLd(zone)) }}
      />

      <BlocUnPage
        photo={zone.slug}
        alt={ALTS_BLOC1[cle] ?? zone.imageAlt ?? `${zone.name} (${zone.postalCode}), commune du Grand Besançon`}
        surtitre={`${zone.name} · ${zone.postalCode}`}
        titre={titreBloc1(cle, zone.h1)}
        description={zone.phraseBloc1 ?? ''}
      />

      <Breadcrumbs
        sousBloc1
        fond="bg-calcaire-neige"
        items={[
          { name: 'Accueil', path: '/' },
          { name: 'Communes', path: '/zones' },
          { name: zone.name, path: `/zones/${zone.slug}` },
        ]}
      />

      <PrestationsEmpilees services={prestations} titre={`Nos prestations à ${zone.name}`} avecTarifs={false} rythme="plage-page" />

      <CorpsEnBandes
        blocs={zone.blocks}
        debut={
          <>
            <div className="space-y-5 text-chapo text-fonte-nuit">
              {paragraphesCourts(zone.intro).map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            {zone.fait && (
              <aside
                className="mt-8 border-l-2 border-laiton-franc bg-calcaire-voile px-6 py-5"
                aria-label="Repère sur la commune"
              >
                <p className="text-lecture text-fonte-nuit">{zone.fait}</p>
                {zone.source && <p className="mt-2 text-legende text-calcaire-ombre">Source : {zone.source}</p>}
              </aside>
            )}
          </>
        }
        finLarge
        fin={
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <AnimatedSection>
              <h2 className="text-titre-m text-fonte-abysse">Autres communes desservies dans le secteur</h2>
              {zone.neighbours.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {zone.neighbours.map((voisine) => {
                    const page = communes.find((c) => c.name === voisine)
                    return (
                      <li key={voisine}>
                        {page ? (
                          <Link
                            href={`/zones/${page.slug}`}
                            className="inline-flex rounded-module border border-calcaire-brume bg-calcaire-neige px-3.5 py-2 text-legende text-calcaire-basalte transition-colors hover:border-jura-franc hover:text-jura-dense"
                          >
                            {voisine}
                          </Link>
                        ) : (
                          <span className="inline-flex rounded-module border border-calcaire-pierre bg-calcaire-neige px-3.5 py-2 text-legende text-calcaire-roche">
                            {voisine}
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              )}
              <Link
                href="/zones"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-fonte-abysse underline decoration-laiton-franc decoration-2 underline-offset-4"
              >
                Toutes les communes couvertes
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </AnimatedSection>
            <CarteCommunes commune={zone.slug} />
          </div>
        }
      />

      <Faq items={zone.faq} eyebrow={zone.name} rythme="plage-page" />

      <FormulaireFin
        title={`Panne de chauffage à ${zone.name} ?`}
        subtitle={`Nous intervenons à ${zone.name} et dans les communes voisines. Appelez, nous vous donnons la piste, le tarif et un créneau réaliste.`}
      />
    </>
  )
}
