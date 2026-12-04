#!/usr/bin/env python3
"""Photos du bloc 1 des zones, des prestations et de Tarifs (30/11/2026, kickoff « bloc 1 partout »).

Chaque page garde SA photo (celle déjà en haut de la page, 1 600 px, trop petite en plein écran),
agrandie x3 par Topaz Standard V2 (fal, 0,08 $ par photo, accord de Rémy le 30/11), puis déclinée
dans public/bloc1/ :
- `<nom>-tel.webp` : bande en hauteur au rapport de la bande de l'accueil (1,12), pleine hauteur,
  centrée sur l'appareil, ramenée à 2 700 px de large (téléphone, tablette) ;
- `<nom>-ordi.webp` : photo entière ramenée à 2 880 px de large (ordinateur).
Besançon (carte dessinée en tête) prend le radiateur de /realisations (la pompe à chaleur jusqu'au 04/12/2026), Tarifs le
désembouage de /realisations : aucune n'est en bloc 1 ailleurs.
Les tirages agrandis restent dans tasks/tirages/ (hors git) : relancer ne repaie rien.
Recette reprise de forage-puits-roussillon.fr/tasks/photos-bloc1-partout.py.

Usage : python3 tasks/photos-bloc1-partout.py   (environ 30 s par photo à la première passe)
"""
import base64, json, sys, urllib.request
from pathlib import Path
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent
SORTIE = RACINE / 'public' / 'bloc1'
TIRAGES = RACINE / 'tasks' / 'tirages'
CLE = next(l.split('=', 1)[1].strip().strip('"\'') for l in (RACINE.parent / '.ops.env').read_text().splitlines() if l.startswith('FAL_KEY='))

# nom : (photo source, centre de la bande téléphone en part de la largeur, lu sur la photo)
# Besançon : la pompe à chaleur est dans la moitié basse ; la bande téléphone part de 36 % de la
# hauteur pour la remonter au-dessus du formulaire (relecture à froid du 30/11/2026).
HAUT_TEL: dict[str, float] = {}
PHOTOS = {
    'avanne-aveney': ('public/zones/avanne-aveney.jpg', 0.49),
    'chatillon-le-duc': ('public/zones/chatillon-le-duc.jpg', 0.37),
    'ecole-valentin': ('public/zones/ecole-valentin.jpg', 0.61),
    'franois': ('public/zones/franois.jpg', 0.47),
    'mamirolle': ('public/zones/mamirolle.jpg', 0.51),
    'marchaux-chaudefontaine': ('public/zones/marchaux-chaudefontaine.jpg', 0.40),
    'miserey-salines': ('public/zones/miserey-salines.jpg', 0.48),
    'pirey': ('public/zones/pirey.jpg', 0.50),
    'roche-lez-beaupre': ('public/zones/roche-lez-beaupre.jpg', 0.55),
    'saint-vit': ('public/zones/saint-vit.jpg', 0.50),
    'serre-les-sapins': ('public/zones/serre-les-sapins.jpg', 0.53),
    'thise': ('public/zones/thise.jpg', 0.56),
    # 04/12/2026 (BJR) : Châtillon, Mamirolle et Serre refaites (pompe à chaleur et fioul retirés), tirages refaits.
    # 04/12/2026 (BJR, gaz seulement) : la pompe à chaleur cède la place au radiateur de /realisations.
    'besancon': ('public/realisations/04-radiateur.jpg', 0.55),
    'climatisation-reversible': ('public/services/climatisation-reversible.jpg', 0.38),
    'depannage-ballon-eau-chaude': ('public/services/depannage-ballon-eau-chaude.jpg', 0.41),
    'depannage-chaudiere-fioul': ('public/services/depannage-chaudiere-fioul.jpg', 0.55),
    'depannage-chaudiere-gaz': ('public/services/depannage-chaudiere-gaz.jpg', 0.42),
    'depannage-chauffage-electrique': ('public/services/depannage-chauffage-electrique.jpg', 0.48),
    'depannage-pompe-chaleur': ('public/services/depannage-pompe-chaleur.jpg', 0.52),
    'desembouage-chauffage': ('public/services/desembouage-chauffage.jpg', 0.45),
    'entretien-annuel-chaudiere': ('public/services/entretien-annuel-chaudiere.jpg', 0.50),
    'remplacement-chaudiere': ('public/services/remplacement-chaudiere.jpg', 0.50),
    'tarifs': ('public/realisations/06-desembouage.jpg', 0.60),
}
RAPPORT_TEL, LARGEUR_TEL, LARGEUR_ORDI, QUALITE = 1.12, 2700, 2880, 74


def agrandir(nom: str, src: Path) -> Path:
    tirage = TIRAGES / f'{nom}-x3.png'
    if tirage.exists():
        return tirage
    corps = {'image_url': 'data:image/jpeg;base64,' + base64.b64encode(src.read_bytes()).decode(),
             'model': 'Standard V2', 'upscale_factor': 3, 'output_format': 'png'}
    req = urllib.request.Request('https://fal.run/fal-ai/topaz/upscale/image', data=json.dumps(corps).encode(),
                                 headers={'Authorization': f'Key {CLE}', 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=600) as r:
        d = json.load(r)
    with urllib.request.urlopen(d['image']['url'], timeout=300) as r:
        tirage.write_bytes(r.read())
    return tirage


def main() -> int:
    SORTIE.mkdir(parents=True, exist_ok=True)
    TIRAGES.mkdir(parents=True, exist_ok=True)
    choix = sys.argv[1:] or list(PHOTOS)
    for nom in choix:
        src, centre = PHOTOS[nom]
        im = Image.open(agrandir(nom, RACINE / src)).convert('RGB')
        l, h = im.size
        ordi = im.resize((LARGEUR_ORDI, round(LARGEUR_ORDI * h / l)), Image.LANCZOS)
        ordi.save(SORTIE / f'{nom}-ordi.webp', 'WEBP', quality=QUALITE, method=6)
        y = round(HAUT_TEL.get(nom, 0) * h)
        lt = min(l, round((h - y) * RAPPORT_TEL))
        g = min(max(round(centre * l - lt / 2), 0), l - lt)
        tel = im.crop((g, y, g + lt, h)).resize((LARGEUR_TEL, round(LARGEUR_TEL * (h - y) / lt)), Image.LANCZOS)
        tel.save(SORTIE / f'{nom}-tel.webp', 'WEBP', quality=QUALITE, method=6)
        print(f'{nom} : tirage {l}x{h}, tel {tel.size[0]}x{tel.size[1]}, ordi {ordi.size[0]}x{ordi.size[1]}', flush=True)
    print(f'OK : {2 * len(choix)} photos du bloc 1 écrites')
    return 0


if __name__ == '__main__':
    sys.exit(main())
