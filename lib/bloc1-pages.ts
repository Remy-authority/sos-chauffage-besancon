/**
 * Textes du bloc 1 des pages intérieures (kickoff Rémy du 30/11/2026).
 *
 * Le H1 affiché reste celui du contenu (`h1` des JSON, aussi lu par les données structurées),
 * sauf quand il ne tient pas sur deux lignes : il est alors raccourci ICI, sans toucher au JSON.
 * La phrase du bloc 1 vit dans le JSON de chaque page (`phraseBloc1`), là où check-footprint.py
 * la compare aux sites frères : une par page, jamais deux fois la même ; pour une commune, tirée
 * de son fait sourcé (geo.api.gouv.fr) ; pour une prestation, de sa propre page ; pour les tarifs,
 * d'une fourchette déjà publiée et sourcée sur /tarifs. Aucun chiffre neuf.
 */

export const TITRES_BLOC1: Record<string, string> = {
  'zone/besancon': 'Dépannage chauffage à Besançon',
  'zone/pirey': 'Dépannage chauffage à Pirey',
  'service/climatisation-reversible': 'Installation climatisation réversible à Besançon',
  'service/depannage-ballon-eau-chaude': 'Dépannage ballon d’eau chaude à Besançon',
  'service/depannage-chauffage-electrique': 'Dépannage chauffage électrique à Besançon',
  'service/desembouage-chauffage': 'Désembouage de chauffage à Besançon',
}


/** Texte de la photo quand le bloc 1 n'utilise pas la photo de tête d'avant (son texte décrivait une autre image). */
export const ALTS_BLOC1: Record<string, string> = {
  'zone/besancon': 'Pompe à chaleur posée contre une maison en pierre, un clocher à dôme comtois au loin',
  tarifs: 'Désembouage d’un radiateur en fonte, la pompe raccordée sur une bâche de protection',
}

export const titreBloc1 = (cle: string, h1: string) => TITRES_BLOC1[cle] ?? h1

/**
 * Photos ajoutées au corps des prestations pour qu'aucune suite de plus de deux volets ne reste
 * sans visuel (kickoff du 30/11/2026). Photos déjà présentes dans le site, chacune montre LA
 * prestation entière ; clé = index du volet dans le JSON de la prestation.
 */
export const VISUELS_CORPS: Record<string, Record<number, { image: string; imageAlt: string }>> = {
  'depannage-chaudiere-gaz': {
    2: {
      image: '/realisations/01-chaudiere-gaz.jpg',
      imageAlt: 'Chaudière gaz murale et ses raccords en cuivre, dans une cuisine',
    },
  },
  'climatisation-reversible': {
    2: {
      image: '/conseils/climatisation-reversible-intersaison-comtoise/unite-interieure.jpg',
      imageAlt: 'Climatisation réversible posée en haut du mur d’un séjour',
    },
  },
  'depannage-ballon-eau-chaude': {
    4: {
      image: '/conseils/ballon-ou-eau-chaude-instantanee/cover.jpg',
      imageAlt: 'Ballon d’eau chaude raccordé en cuivre, dans une cave en pierre',
    },
  },
}

/** Même règle pour le corps de /tarifs : quatre volets de texte, une photo au troisième (l'eau chaude). */
export const VISUELS_TARIFS: Record<number, { image: string; imageAlt: string }> = {
  2: {
    image: '/realisations/05-ballon.jpg',
    imageAlt: 'Ballon d’eau chaude vertical raccordé en cuivre avec son groupe de sécurité, dans une cave en pierre',
  },
}
