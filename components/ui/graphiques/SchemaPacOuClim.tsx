import type { SVGProps } from 'react'
import { BORD, CHAUD, EAU, Etiquettes, FER, Mot, Radiateur, Tuyau, UniteExterieure, type Etiquette } from './commun'

/**
 * Pompe à chaleur air-eau et climatisation réversible côte à côte, dessinées (30/11/2026,
 * #R52), d'après le volet « ne confondons pas » : l'air-eau chauffe l'eau des radiateurs ou du
 * plancher et remplace la chaudière ; l'air-air souffle l'air dans la pièce par une unité
 * intérieure, sans toucher au circuit d'eau, et rafraîchit l'été. L'air soufflé bouge.
 */
const ETIQUETTES: Etiquette[] = [
  { texte: 'Unité extérieure', x: 40, y: 372, ancre: 'start', vers: [64, 400] },
  { texte: 'Circuit d’eau', x: 250, y: 300, ancre: 'end', vers: [300, 425] },
  { texte: 'Radiateurs ou plancher', x: 320, y: 140, ancre: 'end', vers: [352, 240] },
  { texte: 'Unité extérieure', x: 910, y: 524, ancre: 'start', vers: [826, 500] },
  { texte: 'Unité intérieure', x: 850, y: 120, ancre: 'start', vers: [900, 176] },
  { texte: 'Air soufflé dans la pièce', x: 1190, y: 440, ancre: 'end', vers: [1060, 340] },
]

export default function SchemaPacOuClim(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 640"
      role="img"
      aria-label="Deux dessins côte à côte : la pompe à chaleur air-eau chauffe l’eau des radiateurs ou du plancher, la climatisation réversible souffle l’air dans la pièce par une unité intérieure, sans circuit d’eau"
      {...props}
    >
      <Mot x={300} y={44} taille={28} gras>
        Pompe à chaleur air-eau
      </Mot>
      <Mot x={900} y={44} taille={28} gras>
        Climatisation réversible
      </Mot>
      <path d="M600 20V620" stroke={FER} strokeWidth="3" strokeDasharray="10 10" />

      {/* gauche : air-eau */}
      <UniteExterieure x={40} y={400} l={190} h={140} />
      <Tuyau d="M230 430H440V386" couleur={CHAUD} />
      <Tuyau d="M230 480H500V386" couleur={EAU} />
      <Radiateur x={340} y={196} l={200} h={190} fond={CHAUD} ondes />
      <Mot x={300} y={604}>
        Remplace la chaudière
      </Mot>

      {/* droite : air-air */}
      <UniteExterieure x={640} y={400} l={190} h={140} />
      <path d="M830 440H870V210" stroke={BORD} strokeWidth="6" fill="none" />
      <path d="M830 470H890V210" stroke={FER} strokeWidth="6" fill="none" />
      <rect x="850" y="150" width="300" height="80" rx="18" fill="#F7F4EE" stroke={BORD} strokeWidth="4" />
      <path d="M870 214H1130" stroke={FER} strokeWidth="4" />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          className="dessin-souffle"
          d={`M${930 + i * 70} 246c10 40 30 70 60 ${100 + i * 20}`}
          fill="none"
          stroke={EAU}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="16 12"
        />
      ))}
      <Mot x={900} y={604}>
        Rafraîchit aussi l’été
      </Mot>

      <Etiquettes liste={ETIQUETTES} />
    </svg>
  )
}
