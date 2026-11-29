import { getImageProps } from 'next/image'
import { Clock, MapPin, Phone } from 'lucide-react'
import { siteConfig } from '@/config/site.config'
import { Button } from '@/components/ui/Button'
import { LeadForm } from '@/components/ui/LeadForm'
import { enDeuxLignes, tailleCqi } from '@/lib/largeur-texte'
import { CARTE } from '@/components/sections/carte-secteur-data'
import {
  QUALITE_BLOC1,
  TAILLES_BLOC1,
  VOILE_MOBILE,
  VOILE_ORDI,
} from '@/components/sections/chaudiere-reglages'

/**
 * Bloc 1 des pages intérieures (communes, prestations, tarifs), kickoff Rémy du 30/11/2026 :
 * la mise en page du bloc 1 de l'accueil, sans la séquence animée (elle reste à l'accueil).
 *
 * Photo plein cadre de LA commune ou de LA prestation, sur-titre, titre et phrase sur deux lignes
 * chacun de 320 à 1 279 px (#R70), le numéro, puis LE formulaire court. Un seul formulaire dans ce
 * bloc : au téléphone et à la tablette il se pose sous le texte, sur la photo ; sur ordinateur la
 * grille l'envoie dans la colonne de droite. Aucun bouton vers le bas ni vers la page contact.
 *
 * Photos : `public/bloc1/<photo>-tel.webp` (2 700 px) et `-ordi.webp` (2 880 px), produites par
 * `tasks/photos-bloc1-partout.py`. Le navigateur ne charge que celle du format affiché.
 */

/** GIF transparent de 1 px : la source « rien à charger » des <picture> ci-dessous. */
const RIEN = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

/**
 * `sizes` = la largeur réelle de la photo à l'écran : ordinateur, la photo couvre la largeur de la
 * fenêtre (1 440 px sur l'écran de référence, densité 2 servie par le 3 840) ; téléphone, la bande
 * couvre le panneau comme à l'accueil. Jamais `100vw` (kickoff 30/11/2026).
 */
const TAILLE_ORDI = '1440px'

/**
 * Grille ordinateur des pages intérieures : celle de l'accueil (GRILLE_ORDI) avec une colonne de
 * texte plus large, pour un titre 15 à 20 % plus grand (Rémy, 30/11/2026). Le titre prend la
 * taille qui tient sur deux lignes dans cette colonne, plafonnée à 4,1 rem.
 */
const GRILLE_PAGES =
  'lg:mx-auto lg:grid lg:w-full lg:max-w-planche lg:grid-cols-[minmax(0,31rem)_minmax(0,1fr)_22rem] lg:gap-6 lg:px-10 xl:grid-cols-[minmax(0,38rem)_minmax(0,1fr)_24rem]'

function Photo({ photo, alt, mobile }: { photo: string; alt: string; mobile: boolean }) {
  const { props } = getImageProps({
    src: `/bloc1/${photo}-${mobile ? 'tel' : 'ordi'}.webp`,
    alt,
    fill: true,
    priority: true,
    sizes: mobile ? TAILLES_BLOC1.mobile : TAILLE_ORDI,
    quality: QUALITE_BLOC1,
  })
  return (
    <picture>
      <source media={mobile ? '(min-width: 1024px)' : '(max-width: 1023px)'} srcSet={RIEN} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...props} className="object-cover object-center" />
    </picture>
  )
}

/** Met le mot du lieu en laiton dans une ligne du titre (même police, la largeur ne change pas). */
function AvecAccent({ ligne, mot }: { ligne: string; mot?: string }) {
  const i = mot ? ligne.lastIndexOf(mot) : -1
  if (!mot || i < 0) return <>{ligne}</>
  return (
    <>
      {ligne.slice(0, i)}
      <span className="mot-laiton">{mot}</span>
      {ligne.slice(i + mot.length)}
    </>
  )
}

type Props = {
  /** Nom des fichiers dans public/bloc1, sans « -tel.webp » ni « -ordi.webp ». */
  photo: string
  alt: string
  surtitre: string
  /** Le H1, coupé ici en deux lignes équilibrées. */
  titre: string
  /** Une phrase propre à la page, coupée en deux lignes. */
  description: string
  /** Préfixe des champs du formulaire (ids uniques dans la page). */
  idFormulaire?: string
}

export function BlocUnPage({ photo, alt, surtitre, titre, description, idFormulaire = 'bloc1-' }: Props) {
  const lignesTitre = enDeuxLignes(titre, 'titre')
  const lignesTexte = enDeuxLignes(description, 'texte')
  const kTitre = tailleCqi(lignesTitre, 'titre')
  const kTexte = tailleCqi(lignesTexte, 'texte')
  // Le lieu (dernier mot après « à ») passe en laiton, comme « 7j/7 » dans le titre de l'accueil.
  const motAccent = Array.from(titre.matchAll(/(?:^|\s)à\s+([^\s,]+)/g)).pop()?.[1]

  return (
    <section
      id="haut"
      className="relative isolate bg-fonte-nuit pt-[69px] lg:pt-[65px]"
      aria-labelledby="titre-page"
    >
      <div className="relative isolate overflow-hidden lg:flex lg:min-h-[max(calc(100vh-65px),640px)] lg:items-center lg:py-14">
        <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block" aria-hidden="true">
          <Photo photo={photo} alt={alt} mobile={false} />
          <div className={`absolute inset-0 ${VOILE_ORDI}`} />
        </div>
        <div className="pointer-events-none absolute inset-0 -z-10 lg:hidden" aria-hidden="true">
          <Photo photo={photo} alt={alt} mobile />
          <div className={`absolute inset-0 ${VOILE_MOBILE}`} />
        </div>

        <div
          className={`relative flex min-h-[max(calc(100svh-69px),540px)] flex-col justify-center py-6 [@media(max-height:640px)]:py-3 lg:min-h-0 lg:items-center lg:py-0 ${GRILLE_PAGES}`}
        >
          <div className="enceinte w-full lg:col-start-1 lg:max-w-none lg:px-0">
            <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center [container-type:inline-size] lg:mx-0 lg:max-w-none lg:items-start lg:text-left">
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-laiton-clair [text-shadow:0_1px_8px_rgb(0_0_0_/_0.5)] max-[359px]:tracking-[0.06em] sm:text-xs sm:tracking-[0.18em]">
                <span className="hidden h-px w-8 shrink-0 bg-laiton-clair/70 lg:block" aria-hidden="true" />
                {surtitre}
              </p>

              <h1
                id="titre-page"
                style={{ ['--k' as string]: `${kTitre}cqi` }}
                className="mt-4 font-titre text-[min(var(--k),2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-calcaire-neige [text-shadow:0_2px_16px_rgb(0_0_0_/_0.45)] [@media(max-height:640px)]:mt-2.5 lg:mt-5 lg:text-[min(var(--k),4.1rem)]"
              >
                {lignesTitre.map((ligne, i) => (
                  <span key={i} className="block whitespace-nowrap">
                    {i > 0 && <span className="sr-only"> </span>}
                    <AvecAccent ligne={ligne} mot={motAccent} />
                  </span>
                ))}
              </h1>

              <p
                style={{ ['--k' as string]: `${kTexte}cqi` }}
                className="mt-4 text-[min(var(--k),1.125rem)] leading-relaxed text-calcaire-neige/95 [text-shadow:0_1px_10px_rgb(0_0_0_/_0.5)] [@media(max-height:640px)]:mt-2 [@media(max-height:640px)]:leading-snug lg:mt-5"
              >
                {lignesTexte.map((ligne, i) => (
                  <span key={i} className="block whitespace-nowrap">
                    {i > 0 && <span className="sr-only"> </span>}
                    {ligne}
                  </span>
                ))}
              </p>

              {/* Le secteur et les horaires, sous la phrase (Rémy, 30/11/2026) : le rayon est celui de la carte et du formulaire. */}
              <p className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-calcaire-neige [text-shadow:0_1px_8px_rgb(0_0_0_/_0.55)] sm:text-sm [@media(max-height:640px)]:mt-2 lg:mt-5 lg:justify-start">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Clock size={15} strokeWidth={2.2} className="text-laiton-clair" aria-hidden="true" />7 jours sur 7, de 8 h à 18 h
                </span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <MapPin size={15} strokeWidth={2.2} className="text-laiton-clair" aria-hidden="true" />Besançon et {CARTE.km} km autour
                </span>
              </p>

              <div className="mt-7 flex w-full max-w-xs flex-col items-stretch sm:w-auto sm:max-w-none sm:flex-row sm:items-center [@media(max-height:640px)]:mt-4">
                <Button
                  href={`tel:${siteConfig.phone}`}
                  variant="laiton"
                  size="ample"
                  className="chiffre whitespace-nowrap [@media(max-height:640px)]:h-12"
                >
                  <Phone size={18} strokeWidth={2.1} aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </Button>
              </div>
            </div>
          </div>

          <div
            id="demande"
            className="enceinte mt-5 w-full scroll-mt-20 [@media(max-height:640px)]:mt-3 lg:col-start-3 lg:mt-0 lg:max-w-none lg:px-0"
          >
            <div className="mx-auto w-full max-w-md lg:max-w-none">
              <LeadForm ecran1 idPrefix={idFormulaire} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlocUnPage
