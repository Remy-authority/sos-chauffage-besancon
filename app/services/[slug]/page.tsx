import type { Metadata } from 'next'
import Link from 'next/link'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { getRelatedArticles, getService, getServices, getZones } from '@/lib/content'
import { buildMetadata, jsonLdScript, serviceJsonLd } from '@/lib/seo'
import { siteConfig } from '@/config/site.config'
import { paragraphesCourts } from '@/lib/text'
import { titreBloc1, VISUELS_CORPS } from '@/lib/bloc1-pages'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Faq } from '@/components/ui/Faq'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import { ServiceQuickFacts } from '@/components/ui/ServiceQuickFacts'
import { BlocUnPage } from '@/components/sections/BlocUnPage'
import { CorpsEnBandes } from '@/components/sections/CorpsEnBandes'
import { FormulaireFin } from '@/components/sections/FormulaireFin'

// 100 % SSG : une page statique par prestation.
export const dynamicParams = false

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug)
  if (!service) return {}
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    ogImage: service.image ?? imageDediee(service.slug) ?? undefined,
  })
}

/**
 * Visuel de tête d'une prestation, sur le même principe que les communes :
 * détection au build de `public/services/<slug>.jpg`. Tant que le fichier
 * n'existe pas, la page affiche la plaque de repères à la place, jamais une
 * image cassée ni un visuel emprunté à une autre prestation.
 */
function imageDediee(slug: string): string | null {
  return existsSync(join(process.cwd(), 'public', 'services', `${slug}.jpg`))
    ? `/services/${slug}.jpg`
    : null
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug)
  if (!service) notFound()

  const liees = getServices().filter((s) => service.relatedServices.includes(s.slug))
  const articles = getRelatedArticles(service.slug)
  const communes = getZones().slice(0, 8)
  const cle = `service/${service.slug}`
  const ajouts = VISUELS_CORPS[service.slug] ?? {}
  const blocs = service.blocks.map((bloc, i) => (ajouts[i] && !bloc.image ? { ...bloc, ...ajouts[i] } : bloc))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceJsonLd(service)) }}
      />

      <BlocUnPage
        photo={service.slug}
        alt={service.imageAlt ?? service.h1}
        surtitre={`${service.navTitle} · ${siteConfig.city}`}
        titre={titreBloc1(cle, service.h1)}
        description={service.phraseBloc1 ?? ''}
      />

      <Breadcrumbs
        sousBloc1
        items={[
          { name: 'Accueil', path: '/' },
          { name: 'Prestations', path: '/#prestations' },
          { name: service.navTitle, path: `/services/${service.slug}` },
        ]}
      />

      <CorpsEnBandes
        blocs={blocs}
        eager={-1}
        debut={
          <>
            <div className="space-y-5 text-chapo text-fonte-nuit">
              {paragraphesCourts(service.intro).map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <div className="mt-10 [&>*]:mb-0">
              <ServiceQuickFacts bullets={service.bullets} />
            </div>
          </>
        }
        fin={
          <>
            <AnimatedSection className="border-l-2 border-laiton-franc bg-calcaire-neige px-6 py-5">
              <p className="text-lecture text-fonte-nuit">
                Les prix de déplacement, de diagnostic et des pièces les plus courantes sont réunis, avec leurs sources, sur{' '}
                <Link href="/tarifs" className="font-semibold text-fonte-abysse underline decoration-laiton-franc decoration-2 underline-offset-4">
                  la page des tarifs
                </Link>
                . Le montant de votre intervention vous est annoncé au téléphone avant notre venue.
              </p>
            </AnimatedSection>

            {liees.length > 0 && (
              <AnimatedSection className="mt-12">
                <h2 className="text-titre-m">Prestations liées</h2>
                <ul className="mt-5 border-t border-calcaire-pierre">
                  {liees.map((liee) => (
                    <li key={liee.slug}>
                      <Link
                        href={`/services/${liee.slug}`}
                        className="group flex items-center gap-4 border-b border-calcaire-pierre py-4 transition-colors hover:bg-calcaire-neige"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-module border border-calcaire-brume text-jura-franc transition-colors group-hover:border-laiton-franc/50 group-hover:text-laiton-patine">
                          <ServiceIcon icon={liee.icon} className="h-[1.1rem] w-[1.1rem]" />
                        </span>
                        <span className="flex-1 font-titre font-medium text-fonte-nuit transition-colors group-hover:text-jura-dense">
                          {liee.navTitle}
                        </span>
                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                          className="shrink-0 text-calcaire-ombre transition-all duration-300 ease-thermique group-hover:translate-x-1 group-hover:text-laiton-patine"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
            )}

            <AnimatedSection className="mt-12">
              <h2 className="text-titre-m">Cette prestation, près de chez vous</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {communes.map((commune) => (
                  <li key={commune.slug}>
                    <Link
                      href={`/zones/${commune.slug}`}
                      className="inline-flex rounded-module border border-calcaire-brume bg-calcaire-neige px-3.5 py-2 text-legende text-calcaire-basalte transition-colors hover:border-jura-franc hover:text-jura-dense"
                    >
                      {commune.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/zones"
                    className="inline-flex rounded-module border border-jura-franc bg-jura-franc/10 px-3.5 py-2 text-legende font-medium text-jura-dense transition-colors hover:bg-jura-franc/15"
                  >
                    Toutes les communes
                  </Link>
                </li>
              </ul>
            </AnimatedSection>

            {articles.length > 0 && (
              <AnimatedSection className="mt-12 rounded-socle border border-calcaire-pierre bg-calcaire-neige p-7">
                <h2 className="text-titre-s">À lire aussi</h2>
                <ul className="mt-4 space-y-2">
                  {articles.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={`/conseils/${article.slug}`}
                        className="font-medium text-jura-dense underline decoration-jura-mousse underline-offset-4 hover:text-jura-franc"
                      >
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AnimatedSection>
            )}
          </>
        }
      />

      <Faq items={service.faq} eyebrow={service.navTitle} rythme="plage-page" />

      <FormulaireFin
        title={`${service.navTitle} à ${siteConfig.city} ?`}
        subtitle="Un appel suffit pour connaître le prix, ou décrivez la panne en ligne et nous revenons vers vous."
      />
    </>
  )
}
