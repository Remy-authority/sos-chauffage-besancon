import type { ReactNode } from 'react'
import { ServiceBlock } from '@/components/ui/ServiceBlock'
import type { ContentBlock } from '@/lib/content'

/**
 * Corps des pages intérieures en bandes à fonds alternés (kickoff Rémy du 30/11/2026) : un volet
 * par bande, texte ouvert, 48 px de marge au téléphone.
 *
 * Les fonds sont posés depuis la fin : la dernière bande est en voile, parce que la FAQ qui suit est
 * sur fond neige ; la première doit être en neige, parce que la section qui précède (prestations ou
 * fil d'Ariane) est en voile. Si le nombre de bandes ne le permet pas, l'ouverture partage la bande
 * du premier volet plutôt que de coller deux fonds identiques.
 */
const FONDS = ['bg-calcaire-neige', 'bg-calcaire-voile'] as const

function Bande({ fond, large = false, children }: { fond: string; large?: boolean; children: ReactNode }) {
  return (
    <div className={`${fond} py-12 lg:py-20`}>
      <div className={large ? 'enceinte' : 'enceinte max-w-colonne'}>{children}</div>
    </div>
  )
}

type Props = {
  /** Ouverture : introduction, repères, fait sourcé. */
  debut: ReactNode
  blocs: ContentBlock[]
  /** Bloc de clôture facultatif (liens, maillage), sur sa propre bande. */
  fin?: ReactNode
  /** La bande de clôture prend toute la largeur de la page (carte à côté de la liste). */
  finLarge?: boolean
  /** Index du bloc dont l'image se charge sans attendre. */
  eager?: number
}

export function CorpsEnBandes({ debut, blocs, fin, finLarge = false, eager = -1 }: Props) {
  const volets = blocs.map((bloc, i) => (
    <div key={bloc.heading} className="corps-edito [&_h2]:mt-0">
      <ServiceBlock block={bloc} eager={i === eager} />
    </div>
  ))

  let bandes: ReactNode[] = [debut, ...volets]
  if (fin) bandes.push(fin)
  // Nombre pair de bandes = neige en premier et voile en dernier.
  if (bandes.length % 2 === 1 && volets.length > 0) {
    bandes = [
      <div key="debut-et-premier-volet">
        {debut}
        <div className="mt-12">{volets[0]}</div>
      </div>,
      ...bandes.slice(2),
    ]
  }

  const n = bandes.length
  return (
    <article>
      {bandes.map((contenu, i) => (
        <Bande key={i} fond={FONDS[(i + (n % 2 === 0 ? 0 : 1)) % 2]} large={finLarge && !!fin && i === n - 1}>
          {contenu}
        </Bande>
      ))}
    </article>
  )
}

export default CorpsEnBandes
