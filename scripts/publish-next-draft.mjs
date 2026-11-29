/**
 * publish-next-draft.mjs — publie le plus ancien article en attente.
 *
 * Appelé par .github/workflows/publish-article.yml (tous les jours, 7 articles par semaine, Rémy 30/11/2026).
 * Logique :
 *  1. Liste content/drafts/*.mdx, tri alphabétique (préfixes 001-, 002-… => le plus petit d'abord).
 *  2. Si vide : log un avertissement clair et sort en succès (exit 0), sans rien publier.
 *  3. Sinon : déplace le 1er draft vers content/conseils/ en retirant le préfixe numérique,
 *     met `date:` du frontmatter à la date du jour (Europe/Paris), déplace un éventuel dossier
 *     d'assets « <nom-du-draft>.assets/ » vers public/conseils/<slug>/ (le dossier d'images
 *     propre à l'article, référencé par son frontmatter `cover:` et ses balises <Figure>).
 *  4. Écrit les sorties (published / file / slug) dans $GITHUB_OUTPUT pour l'étape commit.
 *
 * Ne fait AUCUN commit/push : c'est le workflow qui s'en charge (traçabilité + secrets).
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DRAFTS = path.join(ROOT, 'content', 'drafts')
const CONSEILS = path.join(ROOT, 'content', 'conseils')
const PUBLIC_CONSEILS = path.join(ROOT, 'public', 'conseils')

/** Écrit une sortie GitHub Actions (no-op en local si $GITHUB_OUTPUT absent). */
function setOutput(key, value) {
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`)
  }
}

/** Date du jour au format YYYY-MM-DD dans le fuseau Europe/Paris. */
function todayParis() {
  // en-CA donne directement YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date())
}

const drafts = fs.existsSync(DRAFTS)
  ? fs.readdirSync(DRAFTS).filter((f) => f.endsWith('.mdx')).sort()
  : []

if (drafts.length === 0) {
  console.warn('::warning::content/drafts/ est vide — aucun article à publier aujourd\'hui. Fin sans erreur.')
  setOutput('published', 'false')
  process.exit(0)
}

const draftFile = drafts[0]
const draftBase = draftFile.replace(/\.mdx$/, '')
const targetFile = draftFile.replace(/^\d+[-_]/, '') // retire le préfixe 001- / 002_
const srcPath = path.join(DRAFTS, draftFile)
const destPath = path.join(CONSEILS, targetFile)

if (fs.existsSync(destPath)) {
  console.error(`::error::${targetFile} existe déjà dans content/conseils/ (collision de slug). Publication annulée, corrigez le nom du draft.`)
  process.exit(1)
}

const today = todayParis()

// Lecture + remplacement ciblé de la ligne `date:` dans le frontmatter (1re occurrence),
// sans re-sérialiser tout le YAML (préserve le fichier à l'identique ailleurs).
let raw = fs.readFileSync(srcPath, 'utf8')
const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
if (!fmMatch) {
  console.error(`::error::${draftFile} n'a pas de frontmatter YAML (--- … ---). Publication annulée.`)
  process.exit(1)
}
let fm = fmMatch[1]

// Garde SEO (mise à jour n°1 du 18/10/2026) : un brouillon dont le title sort
// de 30-60 caractères ou la description de 120-160 n'est PAS publié. Le
// workflow s'arrête en erreur, le brouillon reste en place, à corriger.
function champ(nom) {
  const m = fm.match(new RegExp(`^${nom}:\\s*(.*)$`, 'm'))
  if (!m) return ''
  return m[1].trim().replace(/^(["'])(.*)\1$/, '$2').replace(/\\"/g, '"')
}
const titre = champ('title')
const description = champ('description')
const bornes = [
  ['title', titre.length, 30, 60],
  ['description', description.length, 120, 160],
]
const horsBornes = bornes.filter(([, n, min, max]) => n < min || n > max)
if (horsBornes.length) {
  for (const [nom, n, min, max] of horsBornes) {
    console.error(`::error::${draftFile} : ${nom} de ${n} caractères, attendu entre ${min} et ${max}. Publication refusée.`)
  }
  process.exit(1)
}

// Garde éditoriale (7 articles par semaine, Rémy 30/11/2026) : une FAQ d'au moins
// 3 questions et aucun tiret cadratin, sinon le brouillon n'est PAS publié.
const questions = (fm.match(/^\s*-\s*q:/gm) || []).length
if (questions < 3) {
  console.error(`::error::${draftFile} : FAQ de ${questions} question(s), il en faut 3 au moins. Publication refusée.`)
  process.exit(1)
}
if (raw.includes('\u2014')) {
  console.error(`::error::${draftFile} : tiret cadratin trouvé. Publication refusée.`)
  process.exit(1)
}

if (/^date:.*$/m.test(fm)) {
  fm = fm.replace(/^date:.*$/m, `date: "${today}"`)
} else {
  fm = `date: "${today}"\n${fm}`
}
raw = raw.replace(fmMatch[0], `---\n${fm}\n---`)

fs.mkdirSync(CONSEILS, { recursive: true })
fs.writeFileSync(destPath, raw)
fs.unlinkSync(srcPath)

const slug = targetFile.replace(/\.mdx$/, '')

// Assets optionnels : content/drafts/<draftBase>.assets/* -> public/conseils/<slug>/
// (un dossier PAR article : c'est le chemin que le frontmatter `cover:` et les
// <Figure> du draft référencent déjà, il ne bouge pas à la publication).
const assetsDir = path.join(DRAFTS, `${draftBase}.assets`)
let movedAssets = 0
if (fs.existsSync(assetsDir) && fs.statSync(assetsDir).isDirectory()) {
  const destAssetsDir = path.join(PUBLIC_CONSEILS, slug)
  fs.mkdirSync(destAssetsDir, { recursive: true })
  for (const asset of fs.readdirSync(assetsDir)) {
    fs.renameSync(path.join(assetsDir, asset), path.join(destAssetsDir, asset))
    movedAssets++
  }
  fs.rmdirSync(assetsDir)
}
console.log(`Publié : content/drafts/${draftFile} -> content/conseils/${targetFile} (date: ${today}, ${movedAssets} asset(s) déplacé(s), ${drafts.length - 1} draft(s) restant(s)).`)
setOutput('published', 'true')
setOutput('file', targetFile)
setOutput('slug', slug)
