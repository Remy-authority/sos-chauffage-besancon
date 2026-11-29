import Link from 'next/link'
import type { Zone } from '@/lib/content'
import CarteAgrandir from '@/components/ui/CarteAgrandir'
import { CARTE, NOMS, PAGES, PROJECTION } from '@/components/sections/carte-secteur-data'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ListeCommunes } from '@/components/sections/ListeCommunes'
import { atelier, texteAdresse } from '@/components/ui/Atelier'

/**
 * Bloc 7 de l'accueil : la CARTE DESSINÉE du secteur (#R60), toutes les communes à 30 km ou moins
 * de Besançon en vert, les 13 qui ont leur page cliquables, la liste à côté. Jamais une grille de photos.
 */

/** Place de l'atelier sur la carte, par la projection de la carte (scripts/carte-secteur.py). */
const POINT_ATELIER = atelier
  ? {
      x: ((atelier.lon - PROJECTION.lon0) * PROJECTION.kmLon + PROJECTION.cadreKm) * PROJECTION.echelle,
      y: ((PROJECTION.lat0 - atelier.lat) * PROJECTION.kmLat + PROJECTION.cadreKm) * PROJECTION.echelle,
    }
  : null

/**
 * La carte du secteur (#R60, refaite le 30/11/2026, modèle carreleur-aurillac.fr) : en vert les
 * communes à 30 km ou moins de Besançon, exactement celles que le formulaire accepte ; l'anneau
 * pointillé des 30 km ; les noms, en gras et cliquables pour les communes qui ont leur page ;
 * l'atelier. Contours officiels dans deux images légères (public/carte/secteur-*.svg), le reste
 * en code. Partagée par l'accueil, la page des communes et chaque page de commune
 * (`commune` : la commune de la page en laiton, la carte agrandie s'ouvre sur elle).
 */
export function CarteCommunes({ commune, className = '' }: { commune?: string; className?: string }) {
  const { w, h, cx, cy, rayon, cadre, angle40, yNomCentre } = CARTE
  const ici = commune ? PAGES.find((p) => p.slug === commune) : undefined
  const ouvrir = ici ?? { x: cx, y: cy }
  const etiquettes = [
    ...NOMS.map((n) => ({ nom: n.nom, etiquette: n.etiquette, gras: false })),
    ...PAGES.filter((p) => p.etiquette).map((p) => ({ nom: p.nom, etiquette: p.etiquette!, gras: true })),
  ]
  return (
    <figure className={`carte-secteur vivant m-0 ${className}`}>
      <CarteAgrandir cx={ouvrir.x / w} cy={ouvrir.y / h}>
        <div className="relative aspect-square" style={{ ['--cx' as string]: `${(cx / w) * 100}%`, ['--cy' as string]: `${(cy / h) * 100}%` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/carte/secteur-fond.svg" alt="" width={w} height={h} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/carte/secteur-vert.svg" alt="" width={w} height={h} loading="lazy" decoding="async" className="carte-vert absolute inset-0 h-full w-full" />
          <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full" role="group" aria-labelledby="carte-secteur-titre">
            <title id="carte-secteur-titre">
              Carte de Besançon et des {CARTE.servies} communes où nous dépannons le chauffage, en vert, à {CARTE.km}&nbsp;km ou moins
              {ici ? `, ${ici.nom} en couleur` : ''}
            </title>
            {PAGES.map((p) => (
              <Link key={p.slug} href={`/zones/${p.slug}`} aria-label={`Dépannage chauffage à ${p.nom}`} className="carte-lien">
                <path d={p.d} className={p.slug === ici?.slug ? 'carte-ici' : 'carte-page'} />
              </Link>
            ))}
            <g aria-hidden="true" pointerEvents="none">
              <circle cx={cx} cy={cy} r={rayon} fill="none" className="carte-rayon" strokeWidth="2.6" strokeDasharray="11 9" />
              <circle cx={cx} cy={cy} r={cadre - 1.5} fill="none" stroke="rgb(var(--c-calcaire-brume))" strokeWidth="3" />
              <text
                x={cx + rayon * Math.cos(angle40)}
                y={cy + rayon * Math.sin(angle40)}
                className="carte-rayon carte-rayon-km"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="26"
                fontWeight="700"
              >
                {CARTE.km} km
              </text>
            </g>
            <g aria-hidden="true" pointerEvents="none" className="carte-noms">
              {etiquettes.map(({ nom, etiquette: e, gras }) => {
                const marque = ici && nom === ici.nom
                return (
                  <text
                    key={nom}
                    x={e.x}
                    y={e.y}
                    fontSize={marque ? e.taille * 1.15 : e.taille}
                    strokeWidth={e.taille * 0.26}
                    fontWeight={gras ? 700 : 500}
                    className={marque ? 'carte-nom-ici' : gras ? 'carte-nom-page' : 'carte-nom-autre'}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {e.lignes.length === 2 ? (
                      <>
                        <tspan x={e.x} dy="-0.56em">{e.lignes[0]}</tspan>
                        <tspan x={e.x} dy="1.12em">{e.lignes[1]}</tspan>
                      </>
                    ) : (
                      e.lignes[0]
                    )}
                  </text>
                )
              })}
              <circle cx={cx} cy={cy} r="7" className="carte-centre-point" strokeWidth="4" />
              <text x={cx} y={yNomCentre} fontSize="30" fontWeight="800" strokeWidth="8" className={ici?.slug === 'besancon' ? 'carte-nom-ici' : 'carte-nom-page'} textAnchor="middle" dominantBaseline="middle">
                Besançon
              </text>
              {POINT_ATELIER && (
                <>
                  <circle cx={POINT_ATELIER.x} cy={POINT_ATELIER.y} r="17" className="atelier-halo" />
                  <circle cx={POINT_ATELIER.x} cy={POINT_ATELIER.y} r="9" className="atelier-point" />
                </>
              )}
            </g>
          </svg>
        </div>
      </CarteAgrandir>
      <figcaption className="mt-3 flex flex-col items-center gap-1.5 text-center text-legende text-calcaire-basalte">
        <span className="inline-flex items-start gap-2 text-left font-medium text-fonte-abysse">
          <span className="mt-[0.3em] inline-block h-3 w-3 shrink-0 rounded-[2px] border border-jura-franc/40 bg-[#C3D9C9]" aria-hidden="true" />
          En vert : les {CARTE.servies} communes de notre secteur, à {CARTE.km}&nbsp;km ou moins de Besançon
        </span>
        {atelier && (
          <span className="inline-flex items-start gap-2 text-left font-medium text-fonte-abysse">
            <span className="mt-[0.3em] inline-block h-3 w-3 shrink-0 rounded-full border-2 border-white bg-laiton-franc shadow-[0_0_0_3px_rgb(var(--c-laiton-franc)/0.35)]" aria-hidden="true" />
            {atelier.libelle} : {texteAdresse()}
          </span>
        )}
        <span>En gras, les communes qui ont leur page. Contours officiels (IGN, via geo.api.gouv.fr).</span>
      </figcaption>
    </figure>
  )
}

export function CarteGrandBesancon({ zones }: { zones: Zone[] }) {
  return (
    <section id="communes" className="plage bg-calcaire-neige" aria-labelledby="communes-titre">
      <div className="enceinte">
        <SectionHeader
          id="communes-titre"
          align="center"
          eyebrow="Où nous intervenons"
          title="Besançon et toutes les communes à moins de 30 km"
          subtitle="En vert, tout notre secteur. Cliquez sur une commune en gras pour voir son habitat, ses pannes fréquentes et nos délais."
        />
        <div className="mt-12 grid items-stretch gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-14">
          <CarteCommunes />
          <ListeCommunes communes={zones.map((z) => ({ slug: z.slug, name: z.name, postalCode: z.postalCode }))} />
        </div>
      </div>
    </section>
  )
}

export default CarteGrandBesancon
