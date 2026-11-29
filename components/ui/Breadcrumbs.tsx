import Link from 'next/link'
import { breadcrumbJsonLd, jsonLdScript } from '@/lib/seo'

/**
 * Fil d'Ariane posé sous l'en-tête fixe. Traitement T3 : une ligne de relevé,
 * séparateurs en barre oblique fine, page courante en laiton patiné. Émet aussi
 * le BreadcrumbList JSON-LD correspondant.
 */
export function Breadcrumbs({
  items,
  sousBloc1 = false,
  fond = 'bg-calcaire-voile',
}: {
  items: { name: string; path: string }[]
  /** Fil posé sous le bloc 1 (pages intérieures, 30/11/2026) : plus de place à laisser pour l'en-tête. */
  sousBloc1?: boolean
  /** Fond du fil : jamais le même que la section qui le suit (zones : neige, prestations en voile). */
  fond?: string
}) {
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={`border-b border-calcaire-pierre ${fond} ${sousBloc1 ? '' : 'pt-24 lg:pt-28'}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(items)) }}
      />
      <ol className="enceinte flex flex-wrap items-center gap-x-2.5 gap-y-1 py-3.5 text-legende text-calcaire-roche">
        {items.map((item, i) => {
          const dernier = i === items.length - 1
          return (
            <li key={item.path} className="flex items-center gap-2.5">
              {i > 0 && (
                <span aria-hidden="true" className="text-calcaire-brume">
                  /
                </span>
              )}
              {dernier ? (
                <span
                  className="max-w-[20rem] truncate font-medium text-laiton-patine"
                  aria-current="page"
                >
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="transition-colors hover:text-jura-franc">
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
