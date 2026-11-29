import type { SVGProps } from 'react'
import { ACIER, BORD, CHAUD, CLAIR, EAU, Etiquettes, FER, FEU, FLAMME, GAZ, MIEL, Tuyau, type Etiquette } from './commun'

/**
 * Chaudière gaz murale en coupe, dessinée (30/11/2026, #R52) : conduit des fumées, extracteur,
 * échangeur, chambre de combustion, brûleur, électrode d'allumage, vase d'expansion,
 * circulateur, vanne gaz, carte électronique, afficheur et manomètre, puis les cinq raccords.
 * Le même dessin sert trois pages ; seules les étiquettes changent, chacune reprend le texte
 * de SA page (aucune pièce ni aucun chiffre ajouté). La flamme bouge, le circulateur tourne,
 * l'afficheur clignote (coupés si « réduire les animations »).
 */
export type VarianteChaudiere = 'gaz' | 'entretien' | 'remplacement'

const ETIQUETTES: Record<VarianteChaudiere, Etiquette[]> = {
  gaz: [
    { texte: 'Évacuation des fumées', x: 560, y: 66, ancre: 'start', vers: [436, 40] },
    { texte: 'Extracteur', x: 270, y: 122, ancre: 'end', vers: [384, 115] },
    { texte: 'Vase d’expansion', x: 270, y: 212, ancre: 'end', vers: [316, 206] },
    { texte: 'Échangeur', x: 560, y: 210, ancre: 'start', vers: [486, 204] },
    { texte: 'Électrode d’allumage', x: 560, y: 308, ancre: 'start', vers: [471, 302] },
    { texte: 'Brûleur', x: 270, y: 356, ancre: 'end', vers: [356, 348] },
    { texte: 'Circulateur', x: 270, y: 438, ancre: 'end', vers: [322, 430] },
    { texte: 'Vanne gaz', x: 560, y: 438, ancre: 'start', vers: [492, 430] },
    { texte: 'Carte électronique', x: 270, y: 514, ancre: 'end', vers: [316, 508] },
    { texte: 'Code erreur affiché', x: 270, y: 598, ancre: 'end', vers: [332, 590] },
    { texte: 'Manomètre', x: 560, y: 598, ancre: 'start', vers: [490, 590] },
  ],
  entretien: [
    { texte: 'Évacuation des fumées', x: 560, y: 66, ancre: 'start', vers: [436, 40] },
    { texte: 'Vase d’expansion', x: 270, y: 212, ancre: 'end', vers: [316, 206] },
    { texte: 'Corps de chauffe nettoyé', x: 560, y: 210, ancre: 'start', vers: [486, 204] },
    { texte: 'Combustion mesurée', x: 560, y: 308, ancre: 'start', vers: [471, 302] },
    { texte: 'Brûleur nettoyé', x: 270, y: 356, ancre: 'end', vers: [356, 348] },
    { texte: 'Circulateur', x: 270, y: 438, ancre: 'end', vers: [322, 430] },
    { texte: 'Vannes', x: 560, y: 438, ancre: 'start', vers: [492, 430] },
    { texte: 'Organes de sécurité', x: 270, y: 514, ancre: 'end', vers: [316, 508] },
    { texte: 'Pression du circuit', x: 560, y: 598, ancre: 'start', vers: [490, 590] },
  ],
  remplacement: [
    { texte: 'Conduit des fumées', x: 560, y: 66, ancre: 'start', vers: [436, 40] },
    { texte: 'Échangeur', x: 560, y: 210, ancre: 'start', vers: [486, 204] },
    { texte: 'Brûleur', x: 270, y: 356, ancre: 'end', vers: [356, 348] },
    { texte: 'Départ vers les émetteurs', x: 270, y: 668, ancre: 'end', vers: [320, 664] },
    { texte: 'Eau chaude sanitaire', x: 270, y: 742, ancre: 'end', vers: [365, 736] },
    { texte: 'Arrivée du gaz', x: 560, y: 668, ancre: 'start', vers: [416, 664] },
    { texte: 'Condensats à évacuer', x: 560, y: 742, ancre: 'start', vers: [536, 736] },
  ],
}

const ARIA: Record<VarianteChaudiere, string> = {
  gaz: 'Dessin en coupe d’une chaudière gaz murale : brûleur, électrode d’allumage, échangeur, circulateur, vase d’expansion, carte électronique et afficheur du code erreur',
  entretien: 'Dessin en coupe d’une chaudière murale avec les points contrôlés à l’entretien annuel : brûleur, corps de chauffe, combustion, évacuation des fumées, pression, vase d’expansion, circulateur et vannes',
  remplacement: 'Dessin en coupe d’une chaudière murale et de ses raccords : conduit des fumées, départ vers les émetteurs, eau chaude, arrivée du gaz et évacuation des condensats',
}

export default function CoupeChaudiere({ variante, ...props }: SVGProps<SVGSVGElement> & { variante: VarianteChaudiere }) {
  const condensats = variante === 'remplacement'
  return (
    <svg viewBox={variante === 'remplacement' ? '-90 0 940 780' : '0 0 850 780'} role="img" aria-label={ARIA[variante]} {...props}>
      {/* mur */}
      <rect x="250" y="0" width="340" height="780" fill={CLAIR} />

      {/* conduit des fumées, deux tubes l'un dans l'autre */}
      <rect x="384" y="0" width="52" height="74" fill={ACIER} stroke={BORD} strokeWidth="4" />
      <rect x="398" y="0" width="24" height="74" fill="#B9B0A4" />

      {/* raccords sous l'appareil */}
      <Tuyau d="M320 620V780" couleur={FEU} />
      <Tuyau d="M365 620V780" couleur={CHAUD} />
      <Tuyau d="M410 620V780" couleur={GAZ} />
      <Tuyau d="M455 620V780" couleur={EAU} />
      <Tuyau d="M500 620V780" couleur="#5C8396" />
      {condensats && <Tuyau d="M536 600V780" couleur="#D9E4E8" epaisseur={10} />}

      {/* carrosserie */}
      <rect x="290" y="70" width="240" height="550" rx="14" fill="#E6E0D6" stroke={BORD} strokeWidth="5" />

      {/* extracteur */}
      <circle cx="410" cy="115" r="27" fill={ACIER} stroke={BORD} strokeWidth="3" />
      <g className="dessin-tourne" style={{ transformOrigin: '410px 115px' }}>
        <path d="M410 115L410 94M410 115L428 125M410 115L392 125" stroke={FER} strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* vase d'expansion */}
      <rect x="302" y="160" width="28" height="200" rx="13" fill="#C9604A" stroke={BORD} strokeWidth="3" />

      {/* échangeur et ses ailettes */}
      <rect x="338" y="160" width="148" height="88" rx="6" fill={ACIER} stroke={BORD} strokeWidth="3" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${350 + i * 12.5} 168V240`} stroke={FER} strokeWidth="3" />
      ))}

      {/* chambre de combustion, brûleur, flamme, électrode */}
      <rect x="346" y="254" width="132" height="108" rx="6" fill="#3A352F" stroke={BORD} strokeWidth="3" />
      <g className="dessin-flamme" style={{ transformOrigin: '410px 342px' }}>
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={`M${364 + i * 15} 342c-6-10-4-20 1-30 5 10 7 20 1 30Z`}
            fill={FLAMME}
            opacity={0.9}
          />
        ))}
      </g>
      <rect x="356" y="342" width="110" height="14" rx="3" fill={FER} stroke={BORD} strokeWidth="2" />
      <path d="M471 300L455 326" stroke={ACIER} strokeWidth="5" strokeLinecap="round" />
      <path d="M452 331l-6 3 4-6 -6 1 7-5" stroke={MIEL} strokeWidth="2" fill="none" />

      {/* circulateur */}
      <circle cx="345" cy="430" r="24" fill={FER} stroke={BORD} strokeWidth="3" />
      <g className="dessin-tourne" style={{ transformOrigin: '345px 430px' }}>
        <path d="M345 430m-12 0a12 12 0 0 1 24 0M345 430l0-14" stroke={ACIER} strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      <path d="M345 454V620" stroke={BORD} strokeWidth="4" opacity=".35" />

      {/* vanne gaz */}
      <rect x="440" y="412" width="52" height="38" rx="5" fill={FER} stroke={BORD} strokeWidth="3" />
      <rect x="448" y="424" width="36" height="14" rx="3" fill={GAZ} />
      <path d="M410 620V470H466V450" fill="none" stroke={BORD} strokeWidth="4" opacity=".35" />

      {/* carte électronique */}
      <rect x="316" y="482" width="188" height="54" rx="4" fill="#5E7F62" stroke={BORD} strokeWidth="3" />
      <rect x="330" y="494" width="34" height="22" fill="#2E3B34" />
      <rect x="376" y="494" width="20" height="14" fill="#2E3B34" />
      <rect x="408" y="500" width="60" height="8" fill={MIEL} opacity=".7" />
      <rect x="480" y="494" width="14" height="30" fill="#2E3B34" />

      {/* façade du bas : afficheur et manomètre */}
      <rect x="290" y="560" width="240" height="60" rx="0" fill={CLAIR} stroke={BORD} strokeWidth="4" />
      <rect x="332" y="574" width="84" height="32" rx="4" fill="#2E3B34" stroke={BORD} strokeWidth="2" />
      <text
        x="374"
        y="598"
        className="dessin-clignote"
        fill="#9FE0B5"
        fontSize="22"
        fontWeight="700"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
      >
        Err
      </text>
      <circle cx="472" cy="590" r="19" fill="#FFFFFF" stroke={BORD} strokeWidth="3" />
      <path d="M472 590L461 582" stroke={BORD} strokeWidth="3" strokeLinecap="round" />

      <Etiquettes liste={ETIQUETTES[variante]} taille={variante === 'gaz' ? 25 : 23} />
    </svg>
  )
}
