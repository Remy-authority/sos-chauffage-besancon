import type { SVGProps } from 'react'
import { BORD, BOUE, CHAUD, EAU, Etiquettes, FER, FEU, Mot, Radiateur, Tuyau, type Etiquette } from './commun'

/**
 * Circuit de chauffage emboué, dessiné (30/11/2026, #R52), d'après le volet « Reconnaître un
 * circuit emboué » : le radiateur proche chauffe, le suivant est chaud en haut et froid en bas
 * (la boue au fond), le plus éloigné ne monte pas ; le circulateur force ; l'eau sort noire à la
 * purge. Les radiateurs qui chauffent ondulent.
 */
const ETIQUETTES: Etiquette[] = [
  { texte: 'Circulateur qui force', x: 40, y: 570, ancre: 'start', vers: [236, 452] },
  { texte: 'Boue au fond', x: 760, y: 132, ancre: 'start', vers: [730, 362] },
  { texte: 'Eau noire à la purge', x: 1000, y: 64, ancre: 'end', vers: [992, 186] },
]

export default function CircuitEmboue(props: SVGProps<SVGSVGElement>) {
  const boue = (x: number) => (
    <path d={`M${x + 4} 360c20-8 40 6 60 0s40-8 60 0 30 4 52-2V376H${x + 4}Z`} fill={BOUE} opacity=".95" />
  )
  return (
    <svg
      viewBox="0 0 1060 600"
      role="img"
      aria-label="Dessin d’un circuit de chauffage emboué : le radiateur proche de la chaudière chauffe, le suivant est chaud en haut et froid en bas à cause de la boue, le plus éloigné reste froid ; le circulateur force et l’eau sort noire à la purge"
      {...props}
    >
      <defs>
        <linearGradient id="emboue-moitie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor={CHAUD} />
          <stop offset="0.75" stopColor="#D9DEE0" />
        </linearGradient>
      </defs>

      {/* chaudière */}
      <rect x="40" y="130" width="150" height="250" rx="12" fill="#E6E0D6" stroke={BORD} strokeWidth="5" />
      <rect x="66" y="170" width="98" height="70" rx="6" fill="#3A352F" />
      <path d="M86 226c-4-10 0-18 6-24 2 8 6 12 6 24M110 226c-4-10 0-18 6-24 2 8 6 12 6 24M134 226c-4-10 0-18 6-24 2 8 6 12 6 24" fill={FEU} className="dessin-flamme" style={{ transformOrigin: '115px 226px' }} />
      <rect x="66" y="300" width="98" height="40" rx="4" fill="#F7F4EE" stroke={BORD} strokeWidth="2" />

      {/* départ et retour */}
      <Tuyau d="M190 160H1030" couleur={CHAUD} />
      <Tuyau d="M190 350H214V452H1030" couleur={EAU} />
      <circle cx="236" cy="452" r="24" fill={FER} stroke={BORD} strokeWidth="3" />
      <g className="dessin-tourne" style={{ transformOrigin: '236px 452px' }}>
        <path d="M236 452l0-15M236 452l13 8M236 452l-13 8" stroke="#CFC7BC" strokeWidth="4" strokeLinecap="round" />
      </g>

      {[300, 560, 820].map((x) => (
        <g key={x}>
          <Tuyau d={`M${x + 20} 160V196`} couleur={CHAUD} epaisseur={10} />
          <Tuyau d={`M${x + 160} 376V452`} couleur={EAU} epaisseur={10} />
        </g>
      ))}
      <Radiateur x={300} y={186} l={180} h={190} fond={CHAUD} ondes />
      <Radiateur x={560} y={186} l={180} h={190} fond="url(#emboue-moitie)" />
      {boue(560)}
      <Radiateur x={820} y={186} l={180} h={190} fond="#D9DEE0" />
      {boue(820)}
      <rect x="984" y="176" width="16" height="14" rx="2" fill={FER} stroke={BORD} strokeWidth="2" />
      <path d="M992 196c-6 10-6 16 0 18 6-2 6-8 0-18Z" fill="#2A241F" className="dessin-clignote" />

      <Mot x={390} y={500} gras>Proche : chauffe</Mot>
      <Mot x={650} y={500} gras>Froid en bas</Mot>
      <Mot x={910} y={500} gras>Éloigné : reste froid</Mot>

      <Etiquettes liste={ETIQUETTES} />
    </svg>
  )
}
