import type { SVGProps } from 'react'
import { BORD, FER, MIEL } from './commun'

/**
 * La facture type, dessinée (30/11/2026, #R52), d'après le volet « Ce qu'il y a sur la facture,
 * et rien d'autre » : déplacement, diagnostic, main-d'œuvre, pièces avec leur référence, puis la
 * majoration du dimanche ou des jours fériés à part, quand elle s'applique. Fourchettes reprises du
 * tableau de /tarifs (content/tarifs.json), aucun chiffre neuf. Les lignes s'inscrivent une à une.
 */
const POLICE = 'var(--police-texte), system-ui, sans-serif'
const LIGNES: { poste: string; prix: string; detail?: string }[] = [
  { poste: 'Déplacement', prix: '30 à 70 €' },
  { poste: 'Diagnostic', prix: '80 à 150 €', detail: 'dû même sans réparation' },
  { poste: 'Main-d’œuvre', prix: 'selon la panne' },
  { poste: 'Pièces', prix: 'selon la pièce', detail: 'chacune avec sa référence' },
]

export default function SchemaFacture(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 760 640"
      role="img"
      aria-label="Dessin d’une facture : déplacement de 30 à 70 €, diagnostic de 80 à 150 € dû même sans réparation, main-d’œuvre et pièces avec leur référence, puis la majoration du dimanche ou des jours fériés, de 25 à 50 %, sur une ligne à part"
      {...props}
    >
      <rect x="90" y="40" width="580" height="570" rx="6" fill="#000" opacity=".08" transform="translate(10 10)" />
      <rect x="90" y="40" width="580" height="570" rx="6" fill="#FFFFFF" stroke={BORD} strokeWidth="4" />
      <text x="130" y="104" fill={BORD} fontSize="34" fontWeight="700" fontFamily={POLICE}>
        Facture
      </text>
      <path d="M470 84H630M520 104H630" stroke={FER} strokeWidth="6" opacity=".35" strokeLinecap="round" />
      <path d="M130 134H630" stroke={BORD} strokeWidth="3" />

      {LIGNES.map((l, i) => {
        const y = 186 + i * 74
        return (
          <g key={l.poste} className="entree" style={{ ['--decal' as string]: `${0.25 * i + 0.2}s` }}>
            <text x="130" y={y} fill={BORD} fontSize="26" fontWeight="600" fontFamily={POLICE}>
              {l.poste}
            </text>
            <text x="630" y={y} fill={BORD} fontSize="26" fontWeight="600" textAnchor="end" fontFamily={POLICE}>
              {l.prix}
            </text>
            {l.detail && (
              <text x="130" y={y + 28} fill={FER} fontSize="20" fontFamily={POLICE}>
                {l.detail}
              </text>
            )}
            <path d={`M130 ${y + 44}H630`} stroke={FER} strokeWidth="1.5" strokeDasharray="4 6" opacity=".6" />
          </g>
        )
      })}

      <g className="entree" style={{ ['--decal' as string]: '1.3s' }}>
        <rect x="120" y="484" width="520" height="92" rx="6" fill={MIEL} fillOpacity=".35" stroke={BORD} strokeWidth="2.5" strokeDasharray="10 6" />
        <text x="140" y="522" fill={BORD} fontSize="24" fontWeight="600" fontFamily={POLICE}>
          Majoration dimanche ou férié
        </text>
        <text x="620" y="522" fill={BORD} fontSize="24" fontWeight="700" textAnchor="end" fontFamily={POLICE}>
          +25 à 50 %
        </text>
        <text x="140" y="554" fill={FER} fontSize="20" fontFamily={POLICE}>
          à part, seulement quand elle s’applique
        </text>
      </g>
    </svg>
  )
}
