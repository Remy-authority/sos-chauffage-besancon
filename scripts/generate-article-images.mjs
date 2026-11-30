/**
 * Génère les visuels d'un article au moment de sa publication (autoblog).
 *
 * Appelé par le workflow publish-article APRÈS publish-next-draft.mjs, avec le slug de
 * l'article qui vient d'être déplacé dans content/conseils/.
 *
 *   node scripts/generate-article-images.mjs <slug>
 *
 * Produit, selon la recette portefeuille (docs/RECETTE-VISUELS-ARTICLES.md) :
 *  - la couverture, au chemin déjà déclaré dans le frontmatter `cover:`, décrite par `coverAlt:`
 *  - un visuel de corps `/conseils/<slug>-1.jpg`, inséré dans le texte après la 2e section
 *
 * En cas d'échec, sort en code 1 SANS rien committer : le workflow s'arrête, `main` reste
 * intact et le brouillon repart au prochain passage. Un article ne se publie jamais nu.
 *
 * Nécessite GEMINI_API_KEY dans l'environnement.
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import matter from 'gray-matter'
import { imagePorteUnDocument } from './check-image-text.mjs'

const MODEL = 'gemini-3.1-flash-image-preview'
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`
const ROOT = process.cwd()
const CONSEILS = path.join(ROOT, 'content', 'conseils')
const PUBLIC = path.join(ROOT, 'public')
const MAX_TENTATIVES = 3

const slug = process.argv[2]
if (!slug) {
  console.error('Usage : node scripts/generate-article-images.mjs <slug>')
  process.exit(1)
}

// Fournisseur d'images. Bascule du 12/08/2026 (docs/RECETTE-IMAGES-FLUX.md du
// portefeuille) : le projet Google Cloud a ete suspendu pour impaye, GEMINI_API_KEY
// renvoie 403 sur les sites du portefeuille. FLUX dev via fal.ai le remplace (6x moins
// cher). IMAGE_PROVIDER=gemini permet le repli le jour ou la cle Google est reactivee.
const provider = process.env.IMAGE_PROVIDER || 'flux'
const apiKey = provider === 'flux' ? process.env.FAL_KEY : process.env.GEMINI_API_KEY
if (!apiKey) {
  console.error(
    provider === 'flux'
      ? 'FAL_KEY absent de l\'environnement.'
      : 'GEMINI_API_KEY absent de l\'environnement.',
  )
  process.exit(1)
}

// Style visuel du site : ancre géographique et métier, pour que deux sites du portefeuille
// ne produisent jamais la même imagerie (anti-footprint).
const stylePath = path.join(ROOT, 'config', 'image-style.json')
if (!fs.existsSync(stylePath)) {
  console.error(`Style visuel manquant : ${stylePath}`)
  process.exit(1)
}
const style = JSON.parse(fs.readFileSync(stylePath, 'utf8'))

const articlePath = path.join(CONSEILS, `${slug}.mdx`)
if (!fs.existsSync(articlePath)) {
  console.error(`Article introuvable : ${articlePath}`)
  process.exit(1)
}

const raw = fs.readFileSync(articlePath, 'utf8')
const parsed = matter(raw)
const { data: fm } = parsed

// Le frontmatter est conservé TEL QUEL (texte brut) : on ne le réécrit jamais via
// matter.stringify, qui reformaterait les blocs YAML imbriqués (faq, listes) et
// produirait des diffs parasites sur tout l'article. Seul le corps est modifié.
const finFrontmatter = raw.indexOf('\n---', 3)
if (!raw.startsWith('---') || finFrontmatter === -1) {
  console.error('Article sans frontmatter exploitable.')
  process.exit(1)
}
let frontmatterBrut = raw.slice(0, finFrontmatter + 4)
let body = raw.slice(finFrontmatter + 4)

/**
 * Appareil à montrer, déduit du slug et du titre de l'article (30/11/2026).
 * Avant ce jour, le prompt (en français, avec « fonte et laiton », « pièce chauffée ») ne
 * nommait aucun appareil : FLUX dessinait un poêle à bois sur chaque article, même sur un
 * ballon d'eau chaude. Règles de docs/RECETTE-PROMPT-IMAGES.md : anglais, géométrie d'abord,
 * appareil nommé positivement, aucune négation, aucun objet voisin nommé, clés précises
 * d'abord et la générique en dernier.
 */
const CHAUDIERE_GAZ = {
  vue: 'a white wall-hung gas condensing boiler in a tidy utility room, with neat copper and white pipes below it and a small round pressure gauge on its front',
  detail: 'the lower part of a white wall-hung gas condensing boiler, with its round pressure gauge and the neat copper pipes and valves below it',
}

const APPAREILS = [
  // Chaudière qui fait aussi l'eau chaude : la chaudière, pas le ballon.
  [/chaudiere-gaz-radiateurs|vanne-trois-voies|chaudiere-chauffe-eau/, CHAUDIERE_GAZ],
  [/climatisation|clim-|split/, {
    vue: 'a white wall-mounted split air conditioner indoor unit, a long slim rounded box fixed high on a light living room wall above a sofa',
    detail: 'a white wall-mounted split air conditioner indoor unit seen from below at a three-quarter angle, its horizontal louvre slightly open',
  }],
  [/thermodynamique/, {
    vue: 'a tall white heat pump water heater, a vertical cylinder with a compact fan unit on its top, standing on the tiled floor of a tidy laundry room',
    detail: 'the lower part of a tall white heat pump water heater cylinder, with copper water pipes and a brass safety valve connected to it',
  }],
  [/pompe-a-chaleur|pac-|\bpac\b|loi-d-eau|hybride/, {
    vue: 'an air-to-water heat pump outdoor unit, a wide white metal cabinet with one large round black fan grille, standing on a concrete base against a light limestone house wall in a garden',
    detail: 'an air-to-water heat pump outdoor unit seen at a three-quarter angle, its round fan grille and the insulated black pipes running into the wall',
  }],
  [/chauffe-bain/, {
    vue: 'a small white wall-mounted gas instantaneous water heater fixed on a kitchen wall above a stainless steel sink',
    detail: 'a small white wall-mounted gas instantaneous water heater with its copper gas and water pipes below',
  }],
  [/cuve-a-fioul|fioul-cuve|livraison/, {
    vue: 'a domestic heating oil tank, a large rounded dark green polyethylene tank standing in a clean whitewashed basement',
    detail: 'the top of a dark green domestic heating oil tank with its fill pipe and level gauge, in a clean basement',
  }],
  [/fioul|bruleur|gicleur/, {
    vue: 'a floor-standing oil-fired boiler, a white rectangular steel cabinet with a cylindrical pressure-jet burner fixed on its front, in a clean whitewashed basement boiler room with copper pipes',
    detail: 'the cylindrical pressure-jet burner fixed on the front of a white floor-standing oil-fired boiler, with its fuel hoses and copper pipes',
  }],
  [/collectif|immeuble/, {
    vue: 'a clean apartment building boiler room with two large floor-standing gas boilers and thick insulated pipes painted in green and red',
    detail: 'thick insulated heating pipes, pumps and valves in a clean apartment building boiler room',
  }],
  [/ballon|chauffe-eau|eau-chaude|groupe-de-securite|anode|resistance|legionelle|reducteur|eau-brulante|oeuf/, {
    vue: 'a tall white vertical cylindrical electric hot water tank of 200 litres, twice as tall as it is wide, with a perfectly plain smooth white front, mounted on the wall of a tidy utility closet, with copper pipes and a brass safety valve group below it',
    detail: 'the lower part of a white cylindrical electric hot water tank, with its copper pipes and brass safety valve group connected below',
  }],
  [/seche-serviettes/, {
    vue: 'a white towel radiator ladder fixed on a bright bathroom wall next to a washbasin',
    detail: 'a white towel radiator ladder on a bathroom wall, seen at a three-quarter angle with a folded towel on one bar',
  }],
  [/plancher-chauffant/, {
    vue: 'a bright living room with a light oak floor and large windows, warm and welcoming',
    detail: 'an underfloor heating manifold with a row of blue and red plastic loops and brass valves inside a white utility cupboard',
  }],
  [/radiateur-electrique|radiateurs-electriques|inertie|convecteur|fil-pilote|disjoncteur|puissance-radiateur/, {
    vue: 'a modern white flat electric panel radiator fixed under a window in a bright bedroom',
    detail: 'a modern white flat electric panel radiator on a wall, seen at a three-quarter angle',
  }],
  [/fonte/, {
    vue: 'a classic cast iron column radiator painted white under a tall window in an old apartment with wooden floors',
    detail: 'a classic cast iron column radiator painted white, seen at a three-quarter angle with its valve',
  }],
  [/monoxyde|detecteur/, {
    vue: 'a small round white smoke and carbon monoxide alarm fixed on a light wall in a tidy utility room near a white wall-hung boiler',
    detail: 'a small round white carbon monoxide alarm fixed on a light wall',
  }],
  [/thermostat-ambiance|thermostat-sans-fil|thermostat-mal-place|regler-thermostat/, {
    vue: 'a small white wall-mounted room thermostat with a blank display on a light living room wall',
    detail: 'a small white wall-mounted room thermostat with a blank display and one round dial',
  }],
  [/radiateur|thermostatique|purger|equilibrer|glouglou/, {
    vue: 'a white steel panel radiator under a window in a bright living room, with a thermostatic radiator valve on its side',
    detail: 'the side of a white steel panel radiator with its white thermostatic valve head and chrome pipe',
  }],
  [/ventouse|fumee|conduit|ramonage/, {
    vue: 'the round white concentric flue terminal of a condensing boiler on a light limestone house facade',
    detail: 'a white wall-hung gas condensing boiler with its round white flue pipe going up to the ceiling, in a tidy utility room',
  }],
  // Générique EN DERNIER : chaudière gaz murale.
  [/./, CHAUDIERE_GAZ],
]

function appareilDe(texte) {
  const t = texte.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return APPAREILS.find(([re]) => re.test(t))[1]
}

/** Prompt en anglais : géométrie, anti-texte, sujet, lumière du lieu. */
function habillerPrompt(sujet, plan) {
  return [
    plan === 'large'
      ? 'Eye-level shot from about three metres away, the whole subject visible and centred in a landscape frame.'
      : 'Close three-quarter view from about one metre away, the subject filling most of the landscape frame.',
    'Technical interior photograph for a heating engineering magazine, photorealistic, high quality.',
    'All visible surfaces, displays, labels and panels are entirely smooth, blank and free of any inscription.',
    `Subject: ${sujet}.`,
    'Everything is clean, new-looking, in working order, in an empty and uninhabited space.',
    'Light and palette: soft natural daylight, warm neutral tones with light limestone beige and deep fir green accents.',
    'Careful framing, photographic depth of field.',
  ].join(' ')
}

const FLUX_ENDPOINT = 'https://fal.run/fal-ai/flux/dev'

/** Appelle l'API image et renvoie les octets de l'image. */
async function genererImage(prompt) {
  if (provider === 'flux') {
    const res = await fetch(FLUX_ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Key ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        // JAMAIS 'landscape_16_9' (rend 1024x576, perte de resolution silencieuse
        // mesuree le 11/08) : {width,height} rend bien 1600x896.
        image_size: { width: 1280, height: 720 },
        num_images: 1,
        num_inference_steps: 28,
        enable_safety_checker: false,
      }),
    })
    if (!res.ok) throw new Error(`FLUX ${res.status} : ${(await res.text()).slice(0, 300)}`)
    const json = await res.json()
    const url = json?.images?.[0]?.url
    if (!url) throw new Error('Réponse FLUX sans image.')
    const bin = await fetch(url)
    if (!bin.ok) throw new Error(`Téléchargement image ${bin.status}`)
    return Buffer.from(await bin.arrayBuffer())
  }

  // Repli Gemini, conservé tel quel pour IMAGE_PROVIDER=gemini.
  const res = await fetch(`${ENDPOINT}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['TEXT', 'IMAGE'],
        imageConfig: { imageSize: '2K', aspectRatio: '16:9' },
      },
    }),
  })

  if (!res.ok) {
    throw new Error(`API ${res.status} : ${(await res.text()).slice(0, 300)}`)
  }

  const json = await res.json()
  const parts = json?.candidates?.[0]?.content?.parts ?? []
  const image = parts.find((p) => p.inlineData?.data)
  if (!image) {
    throw new Error('Réponse sans image (contenu probablement filtré).')
  }
  return Buffer.from(image.inlineData.data, 'base64')
}

/** Réessaie : l'API filtre parfois une génération sans raison durable. */
async function genererAvecReprises(prompt, etiquette) {
  let derniere
  for (let essai = 1; essai <= MAX_TENTATIVES; essai++) {
    try {
      const octets = await genererImage(prompt)

      // GARDE-FOU DU 11/08/2026 (docs/RECETTE-GARDE-FOU-IMAGES.md du portefeuille) : le
      // cron publie sans qu'aucun humain ne voie l'image. Une image portant un document,
      // un panneau ou un montant est refusée et régénérée. Le risque vaut pour TOUS les
      // générateurs, Gemini comme FLUX.
      const verdict = await imagePorteUnDocument(octets)
      if (verdict.rejet) {
        throw new Error(`garde-fou : ${verdict.motif} (${verdict.textes.slice(0, 4).map((t) => `« ${t} »`).join(', ')})`)
      }

      console.log(`  ${etiquette} : image obtenue (essai ${essai}, ${Math.round(octets.length / 1024)} Ko bruts, garde-fou OK)`)
      return octets
    } catch (err) {
      derniere = err
      console.log(`  ${etiquette} : essai ${essai} échoué (${err.message})`)
      if (essai < MAX_TENTATIVES) await new Promise((r) => setTimeout(r, 4000 * essai))
    }
  }
  throw derniere
}

/**
 * Écrit l'image redimensionnée et compressée en JPEG.
 *
 * L'API rend un JPEG 2K d'environ 3 Mo : inexploitable tel quel sur le web, il faut le
 * ramener à 1600 px de large et le recompresser. `sharp` fait ça partout (macOS comme
 * runner Ubuntu, qui n'a ni sips ni ImageMagick). Repli sur les outils système si sharp
 * venait à manquer, et en dernier recours l'image brute plutôt qu'un article sans visuel.
 */
async function ecrireJpeg(octets, destination) {
  fs.mkdirSync(path.dirname(destination), { recursive: true })

  try {
    const { default: sharp } = await import('sharp')
    await sharp(octets)
      .resize({ width: 1600, withoutEnlargement: true })
      .jpeg({ quality: 72, mozjpeg: true })
      .toFile(destination)
    const ko = Math.round(fs.statSync(destination).size / 1024)
    console.log(`  -> ${path.relative(ROOT, destination)} (${ko} Ko, via sharp)`)
    return
  } catch (err) {
    console.log(`  sharp indisponible (${err.message}), repli sur les outils système`)
  }

  const tmp = destination.replace(/\.jpe?g$/i, '') + '.tmp.jpg'
  fs.writeFileSync(tmp, octets)
  const outils = [
    ['sips', ['-Z', '1600', '-s', 'format', 'jpeg', '-s', 'formatOptions', '72', tmp, '--out', destination]],
    ['magick', [tmp, '-resize', '1600x>', '-quality', '72', destination]],
    ['convert', [tmp, '-resize', '1600x>', '-quality', '72', destination]],
  ]
  for (const [bin, args] of outils) {
    try {
      execFileSync(bin, args, { stdio: 'ignore' })
      fs.unlinkSync(tmp)
      const ko = Math.round(fs.statSync(destination).size / 1024)
      console.log(`  -> ${path.relative(ROOT, destination)} (${ko} Ko, via ${bin})`)
      return
    } catch {
      /* outil absent : on tente le suivant */
    }
  }

  fs.renameSync(tmp, destination)
  const ko = Math.round(fs.statSync(destination).size / 1024)
  console.log(`  -> ${path.relative(ROOT, destination)} (${ko} Ko, NON COMPRESSÉ, aucun outil disponible)`)
}

/** Découpe le corps en sections de niveau 2. */
function sections(texte) {
  const lignes = texte.split('\n')
  const out = []
  lignes.forEach((ligne, i) => {
    if (/^##\s+/.test(ligne)) out.push({ index: i, titre: ligne.replace(/^##\s+/, '').trim() })
  })
  return out
}

/** Insère le visuel de corps après le premier paragraphe de la section choisie. */
function insererVisuel(texte, ligneSection, markdown) {
  const lignes = texte.split('\n')
  let i = ligneSection + 1
  while (i < lignes.length && lignes[i].trim() === '') i++
  while (i < lignes.length && lignes[i].trim() !== '') i++ // fin du 1er paragraphe
  lignes.splice(i, 0, '', markdown)
  return lignes.join('\n')
}

async function main() {
  console.log(`Visuels de l'article « ${fm.title ?? slug} »`)
  const appareil = appareilDe(`${slug} ${fm.title ?? ''}`)
  console.log(`  appareil montré : ${appareil.vue.slice(0, 70)}…`)

  // 1. Couverture, décrite par coverAlt quand l'autoblog l'a rédigé.
  //
  // Beaucoup de brouillons n'ont aucun `cover:` (constat du 04/08 : 5 sites sur 17, dont
  // tous ceux de Besançon). On ne se bloque pas pour autant : on calcule le chemin selon la
  // convention déclarée du site et on insère la ligne dans le frontmatter, sans toucher au
  // reste du bloc.
  let coverRel = fm.cover
  let coverAAjouter = false
  if (!coverRel) {
    coverRel = style.convention === 'dossier'
      ? `/conseils/${slug}/cover.jpg`
      : `/conseils/${slug}.jpg`
    coverAAjouter = true
    console.log(`  aucun \`cover:\` déclaré, chemin retenu : ${coverRel}`)
  }
  const coverDest = path.join(PUBLIC, coverRel.replace(/^\//, ''))

  if (fs.existsSync(coverDest)) {
    // TROU CORRIGÉ LE 11/08 (docs/RECETTE-GARDE-FOU-IMAGES.md, section 3 bis) : une
    // image PRÉ-EXISTANTE (brouillon pré-illustré, asset déplacé par
    // publish-next-draft.mjs) ne passait par aucun contrôle avant cette bascule.
    const verdict = await imagePorteUnDocument(fs.readFileSync(coverDest))
    if (verdict.rejet) {
      throw new Error(`couverture pré-existante refusée par le garde-fou (${coverRel}) : ${verdict.motif}`)
    }
    console.log(`  couverture déjà présente, conservée et contrôlée : ${coverRel}`)
  } else {
    // Sans coverAlt, le titre de l'article fait une description de scène acceptable.
    const octets = await genererAvecReprises(habillerPrompt(appareil.vue, 'large'), 'couverture')
    await ecrireJpeg(octets, coverDest)
  }

  // Déclare la couverture dans le frontmatter si elle n'y était pas. Insertion d'une seule
  // ligne juste avant le `---` de fermeture : le reste du bloc n'est jamais reformaté.
  if (coverAAjouter) {
    const lignes = frontmatterBrut.split('\n')
    const fin = lignes.lastIndexOf('---')
    const alt = (fm.title || slug).replace(/"/g, "'")
    lignes.splice(fin, 0, `cover: "${coverRel}"`, `coverAlt: "${alt}"`)
    frontmatterBrut = lignes.join('\n')
    fs.writeFileSync(articlePath, frontmatterBrut + body)
    console.log('  `cover:` et `coverAlt:` ajoutés au frontmatter')
  }

  // 2. Visuel de corps, s'il n'y en a pas déjà un.
  const aDejaVisuel = /!\[[^\]]*\]\(|<Figure|<Image/.test(body)
  if (aDejaVisuel) {
    console.log('  visuel de corps déjà présent, rien à ajouter.')
  } else {
    const h2 = sections(body)
    if (h2.length === 0) throw new Error('Article sans section de niveau 2 : aucun point d\'insertion.')

    // 2e section de préférence : la 1re est souvent introductive.
    const cible = h2[Math.min(1, h2.length - 1)]

    const octets = await genererAvecReprises(habillerPrompt(appareil.detail, 'proche'), 'visuel de corps')

    // Le visuel suit la convention du site, déduite du chemin de la couverture :
    // dossier par article (/conseils/<slug>/cover.jpg) ou fichiers à plat.
    const coverParArticle = new RegExp(`/conseils/${slug}/`).test(coverRel || '')
    const cheminVisuel = coverParArticle ? `/conseils/${slug}/corps-1.jpg` : `/conseils/${slug}-1.jpg`
    await ecrireJpeg(octets, path.join(PUBLIC, cheminVisuel.replace(/^\//, '')))

    const alt = cible.titre.replace(/"/g, '')
    body = insererVisuel(body, cible.index, `![${alt}](${cheminVisuel})`)
    fs.writeFileSync(articlePath, frontmatterBrut + body)
    console.log(`  visuel inséré après la section « ${cible.titre} »`)
  }

  console.log('Visuels de l\'article prêts.')
}

main().catch((err) => {
  console.error(`\nÉCHEC de la génération des visuels : ${err.message}`)
  console.error('Publication annulée : rien ne sera committé, le brouillon repartira au prochain passage.')
  process.exit(1)
})
