# Astro Buggy

Un petit jeu d'arcade en HTML, CSS et JavaScript, qui se joue dans le navigateur sur ordinateur et sur téléphone. Tu conduis un buggy lunaire, tu sautes les cratères et tu détruis les rochers et les vaisseaux.

Le code, les graphismes et la musique sont originaux. Le jeu s'inspire des jeux d'arcade des années 1980, notamment de Moon Patrol (Irem), sans aucun lien avec l'éditeur.

**Jouer en ligne :** https://ton-pseudo.github.io/astro-buggy/

*(Remplace `ton-pseudo` par ton pseudo GitHub, et le nom du dépôt s'il est différent.)*

## But du jeu

Atteindre le point F en passant les points de passage A, B, C, D et E, avec 3 vies.

- Saute par-dessus les **cratères**.
- Tire devant toi pour détruire les **rochers**.
- Tire vers le haut pour abattre les **vaisseaux** et éviter leurs bombes.
- Tu gagnes une vie bonus à chaque point de passage (5 vies au maximum).
- Le jeu est facile au début, puis la vitesse et le nombre d'obstacles augmentent progressivement.

## Commandes

| Action | Clavier | Téléphone |
|---|---|---|
| Sauter | Espace ou ↑ | Bouton **Sauter** (à gauche) |
| Tirer (devant et en l'air) | X ou Entrée | Bouton **Tirer** (à droite) |
| Couper ou remettre le son | M | Bouton 🔊 |
| Commencer ou rejouer | Espace, X ou Entrée | Appui sur l'écran |

Sur téléphone, le mode **paysage** est conseillé.
- **Android (Chrome)** : le premier appui demande le plein écran. Tu peux aussi utiliser le menu du navigateur, puis « Ajouter à l'écran d'accueil ».
- **iPhone (Safari)** : le plein écran n'est pas possible dans une page web. Utilise **Partager**, puis **Sur l'écran d'accueil**, et lance le jeu depuis l'icône créée.

## Lancer le jeu sur ton ordinateur

1. Ouvre le dossier du projet dans VS Code.
2. Fais un clic droit sur `index.html`, puis **Open with Live Server** (extension Live Server de Ritwick Dey).
3. Tu peux aussi simplement double-cliquer sur `index.html` pour l'ouvrir dans le navigateur.

## Contenu du projet

```
astro-buggy/
├── index.html   Le jeu complet (page, style et code)
└── README.md    Ce fichier
```

Tout le jeu tient dans `index.html`. Le script est découpé en sections commentées : réglages, état du jeu, commandes, son, actions, mise à jour, dessin et boucle principale.

## Réglages

Au début du script, tu peux modifier ces valeurs pour changer la difficulté :

| Réglage | Valeur actuelle | Rôle |
|---|---|---|
| `VIES_DEPART` | 3 | Nombre de vies au départ |
| `VITESSE_DEPART` | 3 | Vitesse de défilement au début |
| `VITESSE_FIN` | 5.5 | Vitesse atteinte à la fin du parcours |
| `DISTANCE_POINT` | 4000 | Distance entre deux points de passage |
| `POINT_FINAL` | 5 | Nombre de points de passage à franchir (5 = on gagne au point F) |
| `FORCE_SAUT` | 11.2 | Hauteur du saut |
| `GRAVITE` | 0.55 | Vitesse de retombée |

## Publier une mise à jour

À chaque modification, dans le terminal de VS Code :

```
git add .
git commit -m "Description de la modification"
git push
```

Le jeu en ligne se met à jour tout seul au bout d'une ou deux minutes. En cas d'ancienne version, recharge la page avec `Ctrl+F5`.

## Journal des modifications

- **v0.6** : le jeu s'appelle désormais Astro Buggy (titre de la page, écran d'accueil et README).
- **v0.5** : musique originale en boucle, bruitages (saut, tir, explosion), bouton et touche pour couper le son, difficulté progressive (vitesse, obstacles et vaisseaux qui augmentent doucement), vie bonus à chaque point de passage, parcours allongé jusqu'au point F.
- **v0.4** : renommage du jeu en Moon Patrol.
- **v0.3** : mesure de la taille réelle de l'écran sur téléphone, boutons placés sur les côtés, demande de plein écran sur Android.
- **v0.2** : mode paysage sur téléphone, avec les boutons par-dessus le jeu.
- **v0.1** : première version jouable (buggy, cratères, rochers, vaisseaux et bombes, points de passage, vies, score).

## Idées pour la suite

- Ajouter un meilleur score enregistré sur l'appareil.
- Ajouter des niveaux avec de nouveaux obstacles (mines, rochers qui roulent).
- Ajouter des bonus (tir amélioré, bouclier).
- Ajouter un bouton pause.
- Régler la difficulté et le volume selon les retours des joueurs.
