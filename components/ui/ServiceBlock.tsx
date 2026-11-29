import Image from 'next/image'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { extractNumberedSteps, paragraphesCourts } from '@/lib/text'
import type { ContentBlock } from '@/lib/content'
import type { ComponentType, SVGProps } from 'react'
import type { Dessin } from '@/lib/content'
import CoupeBallon from '@/components/ui/graphiques/CoupeBallon'
import CoupeChaudiere from '@/components/ui/graphiques/CoupeChaudiere'
import CoupeFioul from '@/components/ui/graphiques/CoupeFioul'
import SchemaFilPilote from '@/components/ui/graphiques/SchemaFilPilote'
import SchemaPacAppoint from '@/components/ui/graphiques/SchemaPacAppoint'
import SchemaPacOuClim from '@/components/ui/graphiques/SchemaPacOuClim'
import CircuitEmboue from '@/components/ui/graphiques/CircuitEmboue'
import SchemaFacture from '@/components/ui/graphiques/SchemaFacture'

type Svg = ComponentType<SVGProps<SVGSVGElement>>
/** Schéma dessiné de chaque volet (30/11/2026, #R52) et sa légende, écrite d'après le texte du volet. */
/** `large` : dessin plus large que haut (viewBox de 1 000 et plus) ; au téléphone il garde une
 * largeur lisible (étiquettes à 9 px au moins, comme le ballon) et se fait glisser. */
/** `moities` : le dessin est fait de deux moitiés indépendantes (viewBox de 1 200 sur 640) ; au
 * téléphone on les empile au lieu de les faire glisser, chacune lisible en entier. */
const DESSINS: Record<Dessin, { Dessin: Svg; legende: string; large?: true; moities?: true }> = {
  'coupe-ballon': {
    Dessin: CoupeBallon,
    legende: 'Un ballon d’eau chaude en coupe, dessiné. En jaune miel, les pièces qui tombent en panne.',
  },
  'chaudiere-gaz': {
    Dessin: (p) => <CoupeChaudiere variante="gaz" {...p} />,
    legende: 'Une chaudière gaz murale en coupe. Le code affiché désigne la pièce ou la sécurité qui a coupé.',
  },
  'chaudiere-entretien': {
    Dessin: (p) => <CoupeChaudiere variante="entretien" {...p} />,
    legende: 'Ce que la visite d’entretien contrôle, pièce par pièce, sur une chaudière murale.',
  },
  'chaudiere-remplacement': {
    Dessin: (p) => <CoupeChaudiere variante="remplacement" {...p} />,
    legende: 'Avant de choisir l’appareil, nous regardons ce qui arrive et repart de la chaudière en place.',
  },
  'coupe-fioul': {
    Dessin: CoupeFioul,
    large: true,
    legende: 'De la cuve au foyer : chaque point où une chaudière fioul peut se mettre en sécurité.',
  },
  'fil-pilote': {
    Dessin: SchemaFilPilote,
    large: true,
    legende: 'Un radiateur arrêté ou plusieurs : la panne n’est pas au même endroit.',
  },
  'pac-appoint': {
    Dessin: SchemaPacAppoint,
    large: true,
    legende: 'Par grand froid, l’appoint complète la pompe à chaleur. Mal réglé, il chauffe mal ou coûte cher.',
  },
  'pac-ou-clim': {
    Dessin: SchemaPacOuClim,
    moities: true,
    legende: 'Même nom de pompe à chaleur, deux services : l’eau des radiateurs, ou l’air de la pièce.',
  },
  'circuit-emboue': {
    Dessin: CircuitEmboue,
    large: true,
    legende: 'Un circuit emboué : plus le radiateur est loin, moins il chauffe, et la boue reste au fond.',
  },
  facture: {
    Dessin: SchemaFacture,
    legende: 'Chaque ligne de la facture, et la majoration à part quand elle s’applique. Fourchettes du tableau ci-dessus.',
  },
}

/**
 * Bloc de contenu d'une page prestation ou commune.
 *
 * Si le corps contient une liste numérotée rédigée en prose (« 1. … 2. … »),
 * elle est rendue en séquence d'étapes plutôt qu'en pavé : le texte reste
 * strictement identique, seule sa mise en forme change.
 *
 * Traitement T3 : les étapes sont des lignes numérotées reliées par un filet
 * vertical, pas des cartes empilées.
 */
export function ServiceBlock({ block, eager = false }: { block: ContentBlock; eager?: boolean }) {
  const etapes = extractNumberedSteps(block.body)

  return (
    <AnimatedSection as="section" className="scroll-mt-28">
      <h2>{block.heading}</h2>

      {etapes ? (
        <>
          {etapes.lead && paragraphesCourts(etapes.lead).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          <ol className="mt-7 space-y-0">
            {etapes.steps.map((etape, i) => (
              <li key={etape.slice(0, 32)} className="relative flex gap-5 pb-7 last:pb-0">
                {i < etapes.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[0.9375rem] top-8 h-[calc(100%-1.5rem)] w-px bg-calcaire-pierre"
                  />
                )}
                <span className="chiffre relative z-[1] flex h-8 w-8 shrink-0 items-center justify-center rounded-plaque border border-laiton-franc/40 bg-laiton-franc/10 font-titre text-sm font-semibold text-laiton-patine">
                  {i + 1}
                </span>
                <span className="pt-1 text-lecture text-calcaire-basalte">{etape}</span>
              </li>
            ))}
          </ol>
        </>
      ) : (
        paragraphesCourts(block.body).map((p) => <p key={p.slice(0, 40)}>{p}</p>)
      )}

      {block.dessin && <SchemaDuVolet dessin={block.dessin} />}

      {block.image && (
        <figure className={`mt-8 ${block.imageTelephoneSeulement ? 'lg:hidden' : ''}`}>
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-bloc border border-calcaire-pierre shadow-pose">
            <Image
              src={block.image}
              alt={block.imageAlt || block.heading}
              fill
              sizes="(min-width: 768px) 704px, 100vw"
              className="object-cover"
              loading={eager ? 'eager' : 'lazy'}
            />
          </div>
          {block.imageCaption && (
            <figcaption className="mt-3 text-legende text-calcaire-roche">
              {block.imageCaption}
            </figcaption>
          )}
        </figure>
      )}
    </AnimatedSection>
  )
}

export default ServiceBlock

function SchemaDuVolet({ dessin }: { dessin: Dessin }) {
  const { Dessin: Schema, legende, large, moities } = DESSINS[dessin]
  return (
    <figure className="vivant mt-8">
      <div
        className={`rounded-bloc border border-calcaire-pierre bg-calcaire-neige p-3 shadow-pose sm:p-6 ${large ? 'overflow-x-auto sm:overflow-visible' : ''}`}
      >
        <Schema className={`h-auto w-full ${large ? 'min-w-[460px] sm:min-w-0' : ''} ${moities ? 'hidden sm:block' : 'block'}`} />
        {moities && (
          <div className="space-y-4 sm:hidden">
            <Schema viewBox="0 0 597 640" className="block h-auto w-full" />
            <Schema viewBox="603 0 597 640" className="block h-auto w-full" />
          </div>
        )}
      </div>
      <figcaption className="mt-3 text-legende text-calcaire-roche">
        {large && <span className="mb-1 block sm:hidden">Faites glisser le schéma pour le voir en entier.</span>}
        {legende}
      </figcaption>
    </figure>
  )
}
