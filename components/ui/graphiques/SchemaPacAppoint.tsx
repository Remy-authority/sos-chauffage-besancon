import type { SVGProps } from 'react'
import { ACIER, BORD, CHAUD, CLAIR, EAU, Etiquettes, FER, FEU, Radiateur, Tuyau, UniteExterieure, type Etiquette } from './commun'

/**
 * Pompe à chaleur air-eau et son appoint, dessinés (30/11/2026, #R52), d'après le volet « Le
 * dimensionnement de l'appoint » : par froid soutenu, l'installation bascule sur l'appoint
 * (résistance intégrée ou chaudière gardée en relève), piloté par la régulation, vers les
 * radiateurs ou le plancher chauffant. L'hélice tourne, les radiateurs chauffent.
 */
const ETIQUETTES: Etiquette[] = [
  { texte: 'Froid soutenu', x: 140, y: 112, ancre: 'start', vers: [106, 160] },
  { texte: 'Unité extérieure', x: 300, y: 300, ancre: 'end', vers: [226, 338] },
  { texte: 'Régulation', x: 420, y: 76, ancre: 'end', vers: [496, 158] },
  { texte: 'Module hydraulique', x: 630, y: 96, ancre: 'start', vers: [590, 140] },
  { texte: 'Appoint : résistance ou chaudière', x: 430, y: 620, ancre: 'start', vers: [515, 345] },
  { texte: 'Radiateurs', x: 1010, y: 236, ancre: 'start', vers: [982, 236] },
  { texte: 'Plancher chauffant', x: 1010, y: 556, ancre: 'start', vers: [978, 552] },
]

export default function SchemaPacAppoint(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 1260 640"
      role="img"
      aria-label="Dessin d’une pompe à chaleur air-eau : l’unité extérieure dans le froid, le module hydraulique avec sa régulation et son appoint, puis les radiateurs et le plancher chauffant"
      {...props}
    >
      {/* dehors : thermomètre bas, flocons */}
      <rect x="96" y="90" width="20" height="120" rx="10" fill="#FFFFFF" stroke={BORD} strokeWidth="3" />
      <rect x="101" y="168" width="10" height="40" fill={EAU} />
      <circle cx="106" cy="222" r="17" fill={EAU} stroke={BORD} strokeWidth="3" />
      {[
        [230, 120],
        [270, 200],
        [190, 250],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} stroke={EAU} strokeWidth="3" strokeLinecap="round">
          <path d={`M${x - 12} ${y}H${x + 12}M${x} ${y - 12}V${y + 12}M${x - 8} ${y - 8}L${x + 8} ${y + 8}M${x - 8} ${y + 8}L${x + 8} ${y - 8}`} />
        </g>
      ))}
      <path d="M20 512H330" stroke={BORD} strokeWidth="4" />
      <UniteExterieure x={60} y={340} l={220} h={160} />

      {/* mur */}
      <rect x="330" y="0" width="44" height="640" fill={CLAIR} stroke={BORD} strokeWidth="3" />

      {/* liaisons, module hydraulique, appoint, régulation */}
      <Tuyau d="M280 380H430" couleur={CHAUD} />
      <Tuyau d="M280 430H430" couleur={EAU} />
      <rect x="430" y="120" width="170" height="340" rx="12" fill="#E6E0D6" stroke={BORD} strokeWidth="5" />
      <rect x="456" y="140" width="80" height="40" rx="4" fill="#2E3B34" stroke={BORD} strokeWidth="2" />
      <path d="M470 160H520" stroke="#9FE0B5" strokeWidth="4" className="dessin-clignote" />
      <rect x="460" y="220" width="110" height="200" rx="40" fill={ACIER} stroke={BORD} strokeWidth="3" />
      <path d="M485 260l30 14-30 14 30 14-30 14 30 14-30 14 30 14-30 14" fill="none" stroke={FEU} strokeWidth="6" strokeLinejoin="round" />

      {/* vers les radiateurs et le plancher */}
      <Tuyau d="M600 200H760V230H800" couleur={CHAUD} />
      <Tuyau d="M600 250H730V330H800" couleur={EAU} />
      <Radiateur x={800} y={160} l={180} h={190} fond={CHAUD} ondes />
      <Tuyau d="M600 420H630V546H650" couleur={CHAUD} epaisseur={12} />
      <rect x="640" y="526" width="340" height="52" fill="#D8CFC2" stroke={BORD} strokeWidth="3" />
      <path
        d="M650 546H960c10 0 10 14 0 14H670c-10 0-10 0 0 0H960"
        fill="none"
        stroke={CHAUD}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path d="M640 578H980" stroke={FER} strokeWidth="4" />

      <Etiquettes liste={ETIQUETTES} />
    </svg>
  )
}
