import type { SVGProps } from 'react'
import { ACIER, BORD, BOUE, CLAIR, Etiquettes, FER, FEU, Tuyau, type Etiquette } from './commun'

/**
 * Chaudière fioul et sa cuve, dessinées (30/11/2026, #R52), d'après le volet « Pourquoi une
 * chaudière fioul s'arrête » : cuve trop basse, dépôts du fond, crépine, ligne d'aspiration,
 * filtre, pompe du brûleur, gicleur, cellule photorésistante, foyer. La flamme bouge.
 */
const ETIQUETTES: Etiquette[] = [
  { texte: 'Cuve trop basse', x: 30, y: 548, ancre: 'start', vers: [110, 392] },
  { texte: 'Dépôts du fond', x: 280, y: 598, ancre: 'end', vers: [160, 462] },
  { texte: 'Crépine', x: 330, y: 598, ancre: 'start', vers: [250, 456] },
  { texte: 'Ligne d’aspiration', x: 430, y: 52, ancre: 'end', vers: [380, 110] },
  { texte: 'Filtre', x: 550, y: 60, ancre: 'start', vers: [508, 96] },
  { texte: 'Pompe du brûleur', x: 560, y: 528, ancre: 'end', vers: [595, 402] },
  { texte: 'Cellule photorésistante', x: 905, y: 222, ancre: 'start', vers: [652, 336] },
  { texte: 'Gicleur', x: 905, y: 300, ancre: 'start', vers: [690, 366] },
  { texte: 'Foyer', x: 905, y: 420, ancre: 'start', vers: [852, 420] },
]

export default function CoupeFioul(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1200 630"
      role="img"
      aria-label="Dessin d’une cuve à fioul reliée à sa chaudière : cuve trop basse, dépôts du fond, crépine, ligne d’aspiration, filtre, pompe du brûleur, gicleur, cellule photorésistante et foyer"
      {...props}
    >
      {/* cuve, fioul presque au fond, dépôts */}
      <rect x="70" y="170" width="260" height="300" rx="30" fill={CLAIR} stroke={BORD} strokeWidth="5" />
      <path d="M74 380H326V440c0 18-12 26-30 26H104c-18 0-30-8-30-26Z" fill="#C79A48" />
      <path d="M76 446c30-8 60 6 90 0s60-8 90 0 50 4 68-2V444c0 16-10 22-28 22H104c-18 0-28-6-28-20Z" fill={BOUE} />
      <rect x="70" y="170" width="260" height="300" rx="30" fill="none" stroke={BORD} strokeWidth="5" />

      {/* aspiration : crépine au fond, ligne, filtre, arrivée à la pompe */}
      <Tuyau d="M250 450V110H470" couleur="#C79A48" epaisseur={12} />
      <rect x="236" y="446" width="28" height="18" rx="4" fill={FER} stroke={BORD} strokeWidth="2" />
      <rect x="470" y="78" width="52" height="84" rx="10" fill={ACIER} stroke={BORD} strokeWidth="4" />
      <rect x="480" y="104" width="32" height="48" rx="6" fill="#C79A48" opacity=".7" />
      <Tuyau d="M522 110H542V402H572" couleur="#C79A48" epaisseur={12} />

      {/* chaudière, foyer et flamme */}
      <rect x="670" y="120" width="210" height="440" rx="10" fill="#E6E0D6" stroke={BORD} strokeWidth="5" />
      <rect x="700" y="300" width="152" height="140" rx="6" fill="#3A352F" stroke={BORD} strokeWidth="3" />
      <g className="dessin-flamme" style={{ transformOrigin: '692px 368px' }}>
        <path d="M692 368c30-30 90-34 150-6-60 32-120 30-150 6Z" fill={FEU} />
        <path d="M694 368c24-16 64-18 104-4-40 18-80 18-104 4Z" fill="#FCD680" />
      </g>
      <path d="M700 470H852M700 500H852M700 530H852" stroke={FER} strokeWidth="3" opacity=".5" />

      {/* brûleur : carter, pompe, cellule, gicleur */}
      <rect x="560" y="322" width="112" height="108" rx="12" fill="#B4553B" stroke={BORD} strokeWidth="4" />
      <circle cx="595" cy="402" r="19" fill={FER} stroke={BORD} strokeWidth="3" />
      <circle cx="595" cy="402" r="6" fill={ACIER} />
      <circle cx="652" cy="338" r="9" fill="#2E3B34" stroke={BORD} strokeWidth="2" />
      <path d="M672 360H690L694 368L690 376H672Z" fill={ACIER} stroke={BORD} strokeWidth="2" />

      <Etiquettes liste={ETIQUETTES} />
    </svg>
  )
}
