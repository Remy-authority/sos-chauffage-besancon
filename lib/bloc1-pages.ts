/**
 * Textes du bloc 1 des pages intérieures (kickoff Rémy du 30/11/2026).
 *
 * Le H1 affiché reste celui du contenu (`h1` des JSON, aussi lu par les données structurées),
 * sauf quand il ne tient pas sur deux lignes : il est alors raccourci ICI, sans toucher au JSON.
 * Une phrase par page, propre à elle, jamais deux fois la même : pour une commune, tirée de son
 * fait sourcé (geo.api.gouv.fr) ; pour une prestation, de sa propre page ; pour les tarifs, d'une
 * fourchette déjà publiée et sourcée sur /tarifs. Aucun chiffre neuf.
 */

export const TITRES_BLOC1: Record<string, string> = {
  'zone/besancon': 'Dépannage chauffage à Besançon',
  'zone/pirey': 'Dépannage chauffage à Pirey',
  'service/climatisation-reversible': 'Installation climatisation réversible à Besançon',
  'service/depannage-ballon-eau-chaude': 'Dépannage ballon d’eau chaude à Besançon',
  'service/depannage-chauffage-electrique': 'Dépannage chauffage électrique à Besançon',
  'service/desembouage-chauffage': 'Désembouage de chauffage à Besançon',
}

export const DESCRIPTIONS_BLOC1: Record<string, string> = {
  'zone/avanne-aveney': 'Rive gauche du Doubs, à l’ouest de Besançon : votre chaudière dépannée 7j/7.',
  'zone/besancon': 'La plus grande commune du Doubs, dépannée quartier par quartier, 7j/7.',
  'zone/chatillon-le-duc': 'Au nord de Besançon, 2 042 habitants : nous y dépannons gaz, fioul et électrique.',
  'zone/ecole-valentin': 'Au nord-ouest de Besançon, sur 3,2 km² : chaudière en panne, nous venons 7j/7.',
  'zone/franois': 'À l’ouest de Besançon, 2 257 habitants : la panne cernée au téléphone d’abord.',
  'zone/mamirolle': 'Sur le premier plateau, au sud-est : nous montons dépanner votre chaudière.',
  'zone/marchaux-chaudefontaine': 'Au nord-est de Besançon, sur 16,4 km² : le tarif annoncé avant de venir.',
  'zone/miserey-salines': 'Au nord-ouest de Besançon, 2 661 habitants : votre chauffage dépanné 7j/7.',
  'zone/pirey': 'À l’ouest de Besançon, sur 6,8 km² : chaudière gaz ou fioul dépannée 7j/7.',
  'zone/roche-lez-beaupre': 'Au bord du Doubs, au nord-est : nous dépannons votre chaudière 7j/7.',
  'zone/saint-vit': 'À mi-chemin de Dole, 5 133 habitants : nous dépannons gaz, fioul et ballon.',
  'zone/serre-les-sapins': 'À l’ouest de Besançon, sur 5,3 km² : la panne cernée, puis le tarif annoncé.',
  'zone/thise': 'Au nord-est de Besançon, 2 994 habitants : chaudière ou ballon dépanné 7j/7.',

  'service/climatisation-reversible': 'Chauffage l’hiver, fraîcheur l’été : posée sans gros travaux à Besançon.',
  'service/depannage-ballon-eau-chaude': 'Plus d’eau chaude ou une flaque au sol : nous dépannons votre ballon 7j/7.',
  'service/depannage-chaudiere-fioul': 'Là où le gaz ne dessert pas la rue, le fioul chauffe : nous le dépannons 7j/7.',
  'service/depannage-chaudiere-gaz': 'Chauffage et eau chaude coupés d’un coup : nous dépannons votre chaudière gaz.',
  'service/depannage-chauffage-electrique': 'Thermostat, résistance ou fil pilote : le radiateur se répare, rarement se change.',
  'service/depannage-pompe-chaleur': 'Une PAC qui décroche en plein hiver : nous la dépannons, air-eau ou air-air.',
  'service/desembouage-chauffage': 'Radiateurs froids, circuit qui chauffe mal : c’est lui qu’il faut nettoyer.',
  'service/entretien-annuel-chaudiere': 'Obligatoire chaque année : l’entretien fait, l’attestation d’entretien remise.',
  'service/remplacement-chaudiere': 'Quinze à vingt ans de confort en jeu : le bon choix, pas celui de l’urgence.',

  tarifs: 'Dépannage d’une chaudière gaz : 100 à 300 €, et votre prix dit avant de venir.',
}

/** Texte de la photo quand le bloc 1 n'utilise pas la photo de tête d'avant (son texte décrivait une autre image). */
export const ALTS_BLOC1: Record<string, string> = {
  'zone/besancon': 'Pompe à chaleur posée contre une maison en pierre, un clocher à dôme comtois au loin',
  tarifs: 'Désembouage d’un radiateur en fonte, la pompe raccordée sur une bâche de protection',
}

export const titreBloc1 = (cle: string, h1: string) => TITRES_BLOC1[cle] ?? h1
export const descriptionBloc1 = (cle: string) => DESCRIPTIONS_BLOC1[cle] ?? ''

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
