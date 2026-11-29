/**
 * Palette et étiquettes communes aux schémas dessinés des prestations (30/11/2026), sur le
 * modèle de CoupeBallon : traits sombres, repères jaune miel (#R66), étiquettes qui entrent en
 * cascade quand le dessin arrive à l'écran (`.vivant` + `.entree`, app/globals.css). Sans
 * script ou avec « réduire les animations », tout est visible d'emblée.
 */
export const MIEL = '#FCD680'
export const BORD = '#26221F'
export const ACIER = '#CFC7BC'
export const CLAIR = '#F3EEE4'
export const FER = '#6E675F'
export const EAU = '#7FA6B8'
export const CHAUD = '#F0A86B'
export const FEU = '#E8863B'
export const GAZ = '#E2C25A'
export const FLAMME = '#8DC3F2'
export const BOUE = '#8A6A4A'

export type Etiquette = { texte: string; x: number; y: number; ancre: 'start' | 'end'; vers: [number, number] }

const POLICE = 'var(--police-texte), system-ui, sans-serif'

export function Etiquettes({ liste, taille = 25 }: { liste: Etiquette[]; taille?: number }) {
  return (
    <>
      {liste.map((e, i) => (
        <g key={e.texte} className="entree" style={{ ['--decal' as string]: `${0.12 * i + 0.2}s` }}>
          <path
            d={`M${e.vers[0]} ${e.vers[1]} L${e.x + (e.ancre === 'start' ? -6 : 6)} ${e.y - 8}`}
            stroke={MIEL}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx={e.vers[0]} cy={e.vers[1]} r="6" fill={MIEL} stroke={BORD} strokeWidth="1.5" />
          <text x={e.x} y={e.y} fill={BORD} fontSize={taille} fontWeight="600" textAnchor={e.ancre} fontFamily={POLICE}>
            {e.texte}
          </text>
        </g>
      ))}
    </>
  )
}

/** Texte posé dans le dessin (légende d'une zone), même police que les étiquettes. */
export function Mot({ x, y, children, taille = 22, ancre = 'middle', couleur = BORD, gras = false }: {
  x: number
  y: number
  children: string
  taille?: number
  ancre?: 'start' | 'middle' | 'end'
  couleur?: string
  gras?: boolean
}) {
  return (
    <text x={x} y={y} fill={couleur} fontSize={taille} fontWeight={gras ? 700 : 500} textAnchor={ancre} fontFamily={POLICE}>
      {children}
    </text>
  )
}

/** Tuyau : trait sombre épais puis couleur du fluide par-dessus. */
export function Tuyau({ d, couleur, epaisseur = 14 }: { d: string; couleur: string; epaisseur?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={BORD} strokeWidth={epaisseur} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={couleur} strokeWidth={epaisseur - 6} strokeLinejoin="round" strokeLinecap="round" />
    </>
  )
}

/** Unité extérieure de pompe à chaleur : caisson, grille et hélice qui tourne. */
export function UniteExterieure({ x, y, l = 220, h = 160 }: { x: number; y: number; l?: number; h?: number }) {
  const r = h * 0.36
  const cx = x + l * 0.4
  const cy = y + h / 2
  return (
    <g>
      <rect x={x} y={y} width={l} height={h} rx="10" fill="#E6E0D6" stroke={BORD} strokeWidth="4" />
      <circle cx={cx} cy={cy} r={r} fill="#3A352F" stroke={BORD} strokeWidth="3" />
      <g className="dessin-tourne" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {[0, 120, 240].map((a) => (
          <ellipse key={a} cx={cx} cy={cy - r * 0.48} rx={r * 0.2} ry={r * 0.46} fill={ACIER} transform={`rotate(${a} ${cx} ${cy})`} />
        ))}
      </g>
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${x + l * 0.78} ${y + 22 + i * ((h - 44) / 5)}H${x + l - 16}`} stroke={FER} strokeWidth="3" />
      ))}
      <rect x={x + 14} y={y + h} width="16" height="12" fill={FER} />
      <rect x={x + l - 30} y={y + h} width="16" height="12" fill={FER} />
    </g>
  )
}

/** Radiateur à éléments ; `chaleur` de 0 (froid) à 1 (chaud) colore l'eau, ondes de chaleur si chaud. */
export function Radiateur({ x, y, l = 180, h = 190, fond = CHAUD, ondes = false }: {
  x: number
  y: number
  l?: number
  h?: number
  fond?: string
  ondes?: boolean
}) {
  const n = Math.round(l / 30)
  const pas = l / n
  return (
    <g>
      {ondes &&
        [0.3, 0.5, 0.7].map((f, i) => (
          <path
            key={f}
            className="dessin-chaleur"
            style={{ animationDelay: `${i * 0.5}s` }}
            d={`M${x + l * f} ${y - 18}c-10-14 10-22 0-38s10-22 0-36`}
            fill="none"
            stroke={FEU}
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x + i * pas + 3} y={y} width={pas - 6} height={h} rx={(pas - 6) / 2} fill={fond} stroke={BORD} strokeWidth="3" />
      ))}
      <rect x={x} y={y + 14} width={l} height="10" fill={BORD} opacity=".25" />
      <rect x={x} y={y + h - 24} width={l} height="10" fill={BORD} opacity=".25" />
    </g>
  )
}
