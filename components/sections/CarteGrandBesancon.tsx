import Link from 'next/link'
import type { Zone } from '@/lib/content'
import { CARTE_VIEWBOX, COMMUNES_TRACEES } from '@/components/ui/graphiques/grand-besancon-geo'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ListeCommunes } from '@/components/sections/ListeCommunes'
import { atelier, texteAdresse } from '@/components/ui/Atelier'

/**
 * Bloc 7 de l'accueil : la CARTE DESSINÉE du Grand Besançon (#R60), Besançon et
 * les 12 communes du site, chacune cliquable vers sa page, la liste à côté.
 * Contours officiels (geo.api.gouv.fr) tracés par
 * scripts/generate-carte-grand-besancon.py. Jamais une grille de photos.
 */

/**
 * Décalages du libellé quand le centre officiel tombe trop près d'un voisin (vérifiés sur
 * capture à 390 et 1440 px) ; `filet` dessine le trait vers le centre officiel.
 */
const ETIQUETTES: Record<string, { dx?: number; dy?: number; ancre?: 'start' | 'end'; filet?: boolean }> = {
  besancon: { dy: 48 },
  'chatillon-le-duc': { dy: -42 },
  'miserey-salines': { dy: 8 },
  thise: { dy: -26 },
  'roche-lez-beaupre': { dy: 18 },
  franois: { dy: 14 },
}

/**
 * Place de l'atelier sur la carte : ses coordonnées (adresse.data.gouv.fr) passées par la projection
 * de la carte, recalée le 30/11/2026 sur les centres officiels des 13 communes (écart < 1 px).
 */
const POINT_ATELIER = { x: 597, y: 616 }

const ORDRE = [...COMMUNES_TRACEES].sort((a, b) => {
  const c = COMMUNES_TRACEES.find((z) => z.slug === 'besancon')!
  return Math.hypot(a.cx - c.cx, a.cy - c.cy) - Math.hypot(b.cx - c.cx, b.cy - c.cy)
})
const RANG = new Map(ORDRE.map((z, k) => [z.slug, k]))

/**
 * La carte seule (figure SVG cliquable), partagée par l'accueil et les pages des communes
 * (30/11/2026 : à côté des communes voisines).
 */
export function CarteCommunes({ className = '' }: { className?: string }) {
  return (
    <figure className={`carte-communes vivant m-0 ${className}`}>
      <svg viewBox={CARTE_VIEWBOX} role="img" aria-labelledby="communes-carte-titre" className="h-auto w-full">
        <title id="communes-carte-titre">Carte de Besançon et des douze communes où nous dépannons le chauffage</title>
        {COMMUNES_TRACEES.map((z) => (
          <Link
            key={z.slug}
            href={`/zones/${z.slug}`}
            aria-label={`Dépannage chauffage à ${z.nom}`}
            className="carte-lien"
            style={{ ['--i' as string]: RANG.get(z.slug) ?? 0 }}
          >
            <path d={z.d} className={z.slug === 'besancon' ? 'carte-centre' : 'carte-commune'} />
          </Link>
        ))}
        <g aria-hidden="true" className="carte-etiquettes">
          {COMMUNES_TRACEES.map((z) => {
            const e = ETIQUETTES[z.slug] ?? {}
            const x = z.cx + (e.dx ?? 0)
            const y = z.cy + (e.dy ?? 0)
            const coupe = z.nom.indexOf('-')
            const morceaux = z.nom.length > 14 && coupe > 0 ? [z.nom.slice(0, coupe), z.nom.slice(coupe + 1)] : [z.nom]
            return (
              <g key={z.slug}>
                {e.filet && <path className="carte-filet" d={`M${z.cx} ${z.cy}L${x} ${y}`} />}
                {e.filet && <circle className="carte-point" cx={z.cx} cy={z.cy} r="4" />}
                <text x={x} y={y} textAnchor={e.ancre ?? 'middle'} dominantBaseline="middle" className={z.slug === 'besancon' ? 'carte-nom carte-nom-centre' : 'carte-nom'}>
                  {morceaux.length === 2 ? (
                    <>
                      <tspan x={x} dy="-0.55em">{morceaux[0]}-</tspan>
                      <tspan x={x} dy="1.1em">{morceaux[1]}</tspan>
                    </>
                  ) : (
                    z.nom
                  )}
                </text>
              </g>
            )
          })}
        </g>
        {atelier && (
          <g aria-hidden="true">
            <circle cx={POINT_ATELIER.x} cy={POINT_ATELIER.y} r="17" className="atelier-halo" />
            <circle cx={POINT_ATELIER.x} cy={POINT_ATELIER.y} r="9" className="atelier-point" />
          </g>
        )}
      </svg>
      {atelier && (
        <p className="mt-3 flex items-center justify-center gap-2 text-legende font-medium text-fonte-abysse">
          <span className="inline-block h-3 w-3 shrink-0 rounded-full border-2 border-white bg-laiton-franc shadow-[0_0_0_3px_rgb(var(--c-laiton-franc)/0.35)]" aria-hidden="true" />
          {atelier.libelle} : {texteAdresse()}
        </p>
      )}
      <figcaption className="mt-3 text-center text-legende text-calcaire-basalte">Contours officiels des communes (IGN, via geo.api.gouv.fr).</figcaption>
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
          title="Besançon et douze communes du Grand Besançon"
          subtitle="Cliquez sur une commune pour voir son habitat, ses pannes fréquentes et nos délais."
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
