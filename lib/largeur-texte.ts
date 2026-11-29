/**
 * Largeur des signes, en em, mesurée dans Chromium sur la production le 30/11/2026 (20 signes
 * à la suite, approche nulle) : titres en Bricolage Grotesque semi-gras à 36 px (la graisse
 * optique la plus large que le bloc 1 utilise), texte en IBM Plex Sans à 18 px.
 *
 * Sert au bloc 1 des pages intérieures (BlocUnPage) : chaque titre et chaque phrase est coupé en
 * deux lignes équilibrées, puis reçoit la plus grande taille qui tient sur deux lignes de 320 à
 * 1279 px (#R70), au lieu de compter les lettres.
 */
const TITRE: Record<string, number> = { "0": 0.644, "1": 0.319, "2": 0.585, "3": 0.603, "4": 0.622, "5": 0.591, "6": 0.635, "7": 0.524, "8": 0.64, "9": 0.634, "a": 0.561, "b": 0.61, "c": 0.552, "d": 0.61, "e": 0.566, "f": 0.391, "g": 0.583, "h": 0.599, "i": 0.252, "j": 0.268, "k": 0.56, "l": 0.251, "m": 0.905, "n": 0.599, "o": 0.595, "p": 0.61, "q": 0.609, "r": 0.409, "s": 0.536, "t": 0.388, "u": 0.592, "v": 0.569, "w": 0.851, "x": 0.558, "y": 0.576, "z": 0.509, "A": 0.684, "B": 0.653, "C": 0.662, "D": 0.673, "E": 0.589, "F": 0.565, "G": 0.694, "H": 0.692, "I": 0.267, "J": 0.342, "K": 0.657, "L": 0.493, "M": 0.89, "N": 0.738, "O": 0.704, "P": 0.619, "Q": 0.72, "R": 0.65, "S": 0.636, "T": 0.579, "U": 0.697, "V": 0.668, "W": 0.979, "X": 0.666, "Y": 0.631, "Z": 0.58, "à": 0.561, "â": 0.561, "ä": 0.561, "ç": 0.552, "é": 0.566, "è": 0.566, "ê": 0.566, "ë": 0.566, "î": 0.309, "ï": 0.287, "ô": 0.596, "ö": 0.596, "ù": 0.592, "û": 0.592, "ü": 0.592, "À": 0.684, "Â": 0.684, "É": 0.589, "È": 0.589, "Ê": 0.589, "Î": 0.334, "Ô": 0.704, "Û": 0.697, " ": 0.23, "’": 0.197, "'": 0.19, "-": 0.338, ",": 0.176, ".": 0.225, ":": 0.22, ";": 0.202, "!": 0.27, "?": 0.428, "(": 0.274, ")": 0.272, "«": 0.427, "»": 0.427, "&": 0.736, "/": 0.273 }
const TEXTE: Record<string, number> = { "0": 0.6, "1": 0.6, "2": 0.6, "3": 0.6, "4": 0.6, "5": 0.6, "6": 0.6, "7": 0.6, "8": 0.6, "9": 0.6, "a": 0.534, "b": 0.58, "c": 0.497, "d": 0.58, "e": 0.549, "f": 0.324, "g": 0.53, "h": 0.568, "i": 0.25, "j": 0.25, "k": 0.527, "l": 0.267, "m": 0.873, "n": 0.568, "o": 0.56, "p": 0.58, "q": 0.58, "r": 0.367, "s": 0.481, "t": 0.342, "u": 0.568, "v": 0.492, "w": 0.768, "x": 0.507, "y": 0.499, "z": 0.464, "A": 0.655, "B": 0.653, "C": 0.609, "D": 0.671, "E": 0.583, "F": 0.559, "G": 0.695, "H": 0.707, "I": 0.4, "J": 0.503, "K": 0.634, "L": 0.501, "M": 0.812, "N": 0.707, "O": 0.708, "P": 0.606, "Q": 0.708, "R": 0.64, "S": 0.572, "T": 0.594, "U": 0.678, "V": 0.614, "W": 0.896, "X": 0.613, "Y": 0.593, "Z": 0.58, "à": 0.534, "â": 0.534, "ä": 0.534, "ç": 0.497, "é": 0.549, "è": 0.549, "ê": 0.549, "ë": 0.549, "î": 0.25, "ï": 0.25, "ô": 0.56, "ö": 0.56, "ù": 0.568, "û": 0.568, "ü": 0.568, "À": 0.655, "Â": 0.655, "É": 0.583, "È": 0.583, "Ê": 0.583, "Î": 0.4, "Ô": 0.708, "Û": 0.678, " ": 0.236, "’": 0.273, "'": 0.242, "-": 0.399, ",": 0.272, ".": 0.272, ":": 0.292, ";": 0.292, "!": 0.284, "?": 0.477, "(": 0.335, ")": 0.335, "«": 0.513, "»": 0.513, "&": 0.694, "/": 0.269 }

/** Approche des titres du bloc 1 (tracking-[-0.025em]), retirée à chaque signe. */
const APPROCHE_TITRE = -0.025

export type Police = 'titre' | 'texte'

/** Mots qui ne finissent jamais une ligne : ils appellent le mot suivant. */
const PETITS_MOTS = new Set(['à', 'au', 'aux', 'de', 'du', 'des', 'un', 'une', 'le', 'la', 'les', 'en', 'et', 'ou', 'sur', 'par', 'pour', 'sans', 'son', 'sa', 'ses', 'votre', 'vos', 'notre', 'nos', 'ce', 'cet', 'cette', 'nous', 'vous'])

/** Largeur d'une ligne en em ; un signe absent de la table compte large (0,7 em). */
export function largeurEnEm(ligne: string, police: Police): number {
  const table = police === 'titre' ? TITRE : TEXTE
  const approche = police === 'titre' ? APPROCHE_TITRE : 0
  return Array.from(ligne).reduce((total, signe) => total + (table[signe] ?? 0.7) + approche, 0)
}

/** Coupe un texte en deux lignes, à l'espace qui rend la plus longue des deux la plus courte. */
export function enDeuxLignes(texte: string, police: Police): [string, string] {
  const mots = texte.trim().split(/\s+/)
  let meilleur: [string, string] = [texte, '']
  let pire = Infinity
  for (let i = 1; i < mots.length; i++) {
    // Jamais une ligne qui commence par « : », « ? »… ni un nombre coupé (« 2 / 994 habitants »).
    if (/^[:;?!»€%]/.test(mots[i]) || mots[i - 1] === '«') continue
    if (/^\d{3}\b/.test(mots[i]) && /^\d{1,3}$/.test(mots[i - 1])) continue
    if (/^k?m²/.test(mots[i])) continue
    // Jamais une première ligne qui finit sur un petit mot (« une flaque au / sol », « d’un / coup »).
    if (PETITS_MOTS.has(mots[i - 1].toLowerCase()) || /^(d|l|qu)[’'][a-zà-ÿ]{1,3}$/i.test(mots[i - 1])) continue
    // Un nombre reste avec son mot (« 2 661 habitants »), la pompe avec « à chaleur ».
    if (/^\d+$/.test(mots[i - 1]) || (mots[i - 1] === 'pompe' && mots[i] === 'à')) continue
    // Une fourchette reste entière : « 100 à 300 € ».
    const fourchette = (j: number) => mots[j] === 'à' && /\d$/.test(mots[j - 1] ?? '') && /^\d/.test(mots[j + 1] ?? '')
    if (fourchette(i) || fourchette(i - 1)) continue
    const a = mots.slice(0, i).join(' ')
    const b = mots.slice(i).join(' ')
    const plusLongue = Math.max(largeurEnEm(a, police), largeurEnEm(b, police))
    if (plusLongue < pire) {
      pire = plusLongue
      meilleur = [a, b]
    }
  }
  return meilleur
}

/**
 * Taille en cqi (largeur de la colonne) pour que la plus longue ligne tienne, avec 6 % de marge
 * (arrondis du navigateur, ombre portée). La taille réelle est ensuite plafonnée en rem par la classe.
 */
export function tailleCqi(lignes: string[], police: Police): number {
  const plusLongue = Math.max(...lignes.map((l) => largeurEnEm(l, police)))
  return Math.floor((94 / plusLongue) * 10) / 10
}
