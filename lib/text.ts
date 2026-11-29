/**
 * lib/text.ts, utilitaires de mise en forme de texte pour l'affichage.
 *
 * Ne modifie jamais le contenu (texte SEO inchangé) : détecte uniquement une
 * structure déjà présente dans la prose (ex. liste numérotée "1. ... 2. ...")
 * pour permettre un rendu visuel (checklist) plutôt qu'un mur de texte.
 */

export interface NumberedSteps {
  /** Phrase d'intro avant le premier numéro (peut être vide). */
  lead: string
  steps: string[]
}

const STEP_MARKER = /(?:^|\s)([1-9])\.\s+(?=[A-ZÀ-Ý])/g

/**
 * Détecte une liste "1. Xxx 2. Xxx 3. Xxx…" (numéros consécutifs à partir de 1,
 * au moins 3 étapes) dans un corps de bloc et la découpe. Retourne `null` si le
 * texte ne suit pas ce motif (reste alors un paragraphe classique).
 */
export function extractNumberedSteps(body: string): NumberedSteps | null {
  const matches = Array.from(body.matchAll(STEP_MARKER))
  if (matches.length < 3) return null

  const sequential = matches.every((m, i) => Number(m[1]) === i + 1)
  if (!sequential) return null

  const lead = body.slice(0, matches[0].index).trim()
  const steps = matches.map((m, i) => {
    const start = m.index! + m[0].length
    const end = i + 1 < matches.length ? matches[i + 1].index! : body.length
    return body.slice(start, end).trim()
  })

  return { lead, steps }
}

/**
 * Paragraphes d'un texte : coupés sur une ligne vide (mise à jour n°1, 18/10/2026, #R67 :
 * 45 mots par paragraphe sur les pages intérieures). Le texte lui-même n'est jamais modifié.
 */
export function paragraphes(texte: string): string[] {
  return texte
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
}

/** Mots d'un texte. */
const nbMots = (t: string) => t.split(/\s+/).filter(Boolean).length

/**
 * Paragraphes de 45 mots au plus (kickoff Rémy du 30/11/2026, #R67) : un paragraphe trop long est
 * coupé en morceaux équilibrés, et seulement à une fin de phrase (un point, puis une majuscule).
 * Aucun mot n'est ajouté, retiré ni déplacé ; une phrase seule de plus de 45 mots reste entière.
 */
export function paragraphesCourts(texte: string, max = 45): string[] {
  return paragraphes(texte).flatMap((p) => {
    if (nbMots(p) <= max) return [p]
    const phrases = p.split(/(?<=[.!?…])\s+(?=[A-ZÀ-ÝÉÈÊ«"(])/)
    const mots = phrases.map(nbMots)
    const n = phrases.length
    // Partition en k morceaux consécutifs qui rend le plus long le plus court (programmation dynamique).
    for (let k = Math.ceil(nbMots(p) / max); k <= n; k++) {
      const somme = (i: number, j: number) => mots.slice(i, j).reduce((a, b) => a + b, 0)
      const meilleur: number[][] = Array.from({ length: k + 1 }, () => Array(n + 1).fill(Infinity))
      const coupe: number[][] = Array.from({ length: k + 1 }, () => Array(n + 1).fill(0))
      meilleur[0][0] = 0
      for (let m = 1; m <= k; m++)
        for (let j = 1; j <= n; j++)
          for (let i = m - 1; i < j; i++) {
            const v = Math.max(meilleur[m - 1][i], somme(i, j))
            if (v < meilleur[m][j]) {
              meilleur[m][j] = v
              coupe[m][j] = i
            }
          }
      if (meilleur[k][n] <= max || k === n) {
        const morceaux: string[] = []
        for (let m = k, j = n; m > 0; m--) {
          const i = coupe[m][j]
          morceaux.unshift(phrases.slice(i, j).join(' '))
          j = i
        }
        return morceaux
      }
    }
    return [p]
  })
}
