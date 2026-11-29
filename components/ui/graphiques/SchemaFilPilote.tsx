import type { SVGProps } from 'react'
import { ACIER, BORD, CHAUD, Etiquettes, FER, Mot, Radiateur, type Etiquette } from './commun'

/**
 * Radiateurs électriques et tableau, dessinés (30/11/2026, #R52), d'après le volet « Un seul
 * radiateur en panne, ou tous » : plusieurs arrêtés, la cause est en amont (disjoncteur
 * divisionnaire, fil pilote, gestionnaire d'énergie) ; un seul, elle est dans l'appareil
 * (résistance, thermostat, carte électronique). Les deux radiateurs qui marchent chauffent.
 */
const PILOTE = '#3D6F94'
const ETIQUETTES: Etiquette[] = [
  { texte: 'Tableau électrique', x: 40, y: 36, ancre: 'start', vers: [66, 64] },
  { texte: 'Disjoncteur divisionnaire', x: 290, y: 106, ancre: 'start', vers: [200, 128] },
  { texte: 'Gestionnaire d’énergie', x: 40, y: 384, ancre: 'start', vers: [140, 300] },
  { texte: 'Fil pilote', x: 606, y: 168, ancre: 'start', vers: [600, 228] },
  { texte: 'Thermostat', x: 945, y: 280, ancre: 'start', vers: [868, 292] },
  { texte: 'Carte électronique', x: 945, y: 352, ancre: 'start', vers: [790, 320] },
  { texte: 'Résistance', x: 945, y: 452, ancre: 'start', vers: [866, 446] },
]

export default function SchemaFilPilote(props: SVGProps<SVGSVGElement>) {
  const radiateurs = [330, 530, 730]
  return (
    <svg
      viewBox="0 0 1180 570"
      role="img"
      aria-label="Dessin d’un tableau électrique relié à trois radiateurs : si plusieurs s’arrêtent, la cause est en amont (disjoncteur divisionnaire, fil pilote, gestionnaire d’énergie) ; si un seul s’arrête, elle est dans l’appareil (résistance, thermostat, carte électronique)"
      {...props}
    >
      {/* tableau électrique */}
      <rect x="40" y="60" width="200" height="270" rx="8" fill="#F7F4EE" stroke={BORD} strokeWidth="5" />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 62 + i * 33
        const coupe = i === 4
        return (
          <g key={i}>
            <rect x={x} y="96" width="26" height="64" rx="3" fill="#FFFFFF" stroke={BORD} strokeWidth="2.5" />
            <rect x={x + 7} y={coupe ? 132 : 104} width="12" height="20" rx="2" fill={coupe ? '#C9604A' : FER} className={coupe ? 'dessin-clignote' : undefined} />
          </g>
        )
      })}
      <rect x="70" y="200" width="140" height="96" rx="6" fill={ACIER} stroke={BORD} strokeWidth="3" />
      <rect x="86" y="216" width="70" height="34" rx="3" fill="#2E3B34" />
      <circle cx="186" cy="234" r="9" fill={FER} />
      <path d="M86 270H194M86 282H160" stroke={FER} strokeWidth="4" />

      {/* alimentation et fil pilote vers les trois radiateurs */}
      <path d="M240 128H900" stroke={FER} strokeWidth="6" fill="none" />
      <path d="M240 228H900" stroke={PILOTE} strokeWidth="6" fill="none" strokeDasharray="14 14" className="dessin-souffle" />
      {radiateurs.map((x) => (
        <g key={x}>
          <path d={`M${x + 40} 128V270`} stroke={FER} strokeWidth="5" />
          <path d={`M${x + 70} 228V270`} stroke={PILOTE} strokeWidth="5" />
        </g>
      ))}
      <Radiateur x={330} y={270} l={160} h={190} fond={CHAUD} ondes />
      <Radiateur x={530} y={270} l={160} h={190} fond={CHAUD} ondes />
      <Radiateur x={730} y={270} l={160} h={190} fond="#D9DEE0" />

      {/* le radiateur arrêté, ouvert : carte, thermostat, résistance */}
      <rect x="748" y="306" width="60" height="28" rx="3" fill="#5E7F62" stroke={BORD} strokeWidth="2" />
      <circle cx="866" cy="294" r="13" fill="#FFFFFF" stroke={BORD} strokeWidth="3" />
      <path d="M866 294V284" stroke={BORD} strokeWidth="3" strokeLinecap="round" />
      <path d="M748 446l12-12 12 12 12-12 12 12 12-12 12 12 12-12 12 12 12-12 12 12" fill="none" stroke="#9A4B35" strokeWidth="4" strokeLinejoin="round" />

      <Mot x={140} y={436}>Plusieurs arrêtés :</Mot>
      <Mot x={140} y={464} gras>la cause est en amont</Mot>
      <Mot x={810} y={510}>Un seul arrêté :</Mot>
      <Mot x={810} y={538} gras>la panne est dans l’appareil</Mot>

      <Etiquettes liste={ETIQUETTES} />
    </svg>
  )
}
