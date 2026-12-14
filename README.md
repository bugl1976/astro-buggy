# Astro Buggy

Un petit jeu d'arcade en HTML, CSS et JavaScript, qui se joue dans le navigateur sur ordinateur et sur téléphone. Tu conduis un buggy lunaire, tu sautes les cratères et tu détruis les rochers et les vaisseaux.

Le code, les graphismes et la musique sont originaux. Le jeu s'inspire des jeux d'arcade des années 1980, notamment de Moon Patrol (Irem), sans aucun lien avec l'éditeur.

**Jouer en ligne :** https://ton-pseudo.github.io/astro-buggy/

*(Remplace `ton-pseudo` par ton pseudo GitHub, et le nom du dépôt s'il est différent.)*

## But du jeu

Atteindre le point H en passant les points de passage A à G, avec 3 vies. Une fois ce parcours terminé, la **mission 2** démarre aussitôt après un compte à rebours de 5 secondes : décor rouge, cratères plus larges, essaims de vaisseaux et vaisseau géant plus coriace. Le score et les vies sont conservés, et le niveau de difficulté choisi reste le même. Une fois la mission 2 terminée, la **mission 3** enchaîne de la même façon : décor bleu glacé, cratères de glace plus larges, essaims plus fréquents et un boss plus coriace. Le classement en ligne est commun aux trois missions. Au point G, un vaisseau géant arrive : il faut le vaincre pour continuer. Il se place au-dessus du buggy et lâche des bombes ; tire vers le haut pour le toucher. Le défilement ralentit pendant le combat, sans jamais s'arrêter. Il a trois phases : plus il est abîmé, plus il attaque vite et vise le buggy.

- Saute par-dessus les **cratères**.
- Tire devant toi pour détruire les **rochers** et les **mines** (pointes rouges au sol).
- Les **rochers qui roulent** (violets) foncent vers toi : saute-les ou détruis-les.
- Tire vers le haut pour abattre les **vaisseaux** et éviter leurs bombes.
- Tu gagnes une vie bonus à chaque point de passage (5 vies au maximum).
- Des bonus tombent du ciel, attrape-les en touchant le buggy : **T** (tir amélioré, la balle traverse les rochers), **B** (bouclier, protège pendant environ 10 secondes : trous, rochers, mines et bombes ne touchent pas le buggy), **+** (vie supplémentaire), **$** (or, rare) : 1000 points.
- Le jeu est facile au début, puis la vitesse et le nombre d'obstacles augmentent progressivement.

## Commandes

| Action | Clavier | Téléphone |
|---|---|---|
| Sauter | Espace ou ↑ | Bouton **Sauter** (à gauche) |
| Tirer (devant et en l'air) | X ou Entrée | Bouton **Tirer** (à droite) |
| Couper ou remettre le son | M | Bouton 🔊 |
| Pause / reprendre | P ou Échap | Bouton ⏸ (en haut) |
| Choisir le niveau (écran d'accueil) | N | Bouton « Niveau » |
| Changer de buggy (écran d'accueil) | B | Bouton « Buggy » |
| Commencer ou rejouer | Espace, X ou Entrée | Appui sur l'écran |

Sur téléphone, le mode **paysage** est conseillé.
- **Android (Chrome)** : utilise le menu du navigateur (les trois points), puis « Installer l'application » ou « Ajouter à l'écran d'accueil ». Lance ensuite le jeu depuis son icône : il s'ouvre sans barre d'adresse.
- **iPhone (Safari)** : le plein écran n'est pas possible dans une page web. Utilise **Partager**, puis **Sur l'écran d'accueil**, et lance le jeu depuis l'icône créée.

## Lancer le jeu sur ton ordinateur

1. Ouvre le dossier du projet dans VS Code.
2. Fais un clic droit sur `index.html`, puis **Open with Live Server** (extension Live Server de Ritwick Dey).
3. Tu peux aussi simplement double-cliquer sur `index.html` pour l'ouvrir dans le navigateur.

## Contenu du projet

```
astro-buggy/
├── index.html          La page : structure, et liens vers le style et les scripts
├── css/
│   └── style.css       L'apparence (couleurs, boutons, mise en page)
├── js/                 Le jeu, découpé par thème, chargé dans l'ordre des numéros
│   ├── 1-config.js            Réglages, niveaux de difficulté, configuration Firebase
│   ├── 2-etat-commandes.js    État du jeu, nouvelle partie, commandes clavier et tactiles
│   ├── 4-son.js               Musique et bruitages
│   ├── 5-classement.js        Meilleur score, classement en ligne, fin de partie
│   ├── 6-effets.js            Éclats, secousse de l'écran, compte des destructions
│   ├── 7-bonus.js             Bonus : tir amélioré, bouclier, vie, or
│   ├── 8-boss.js              Vaisseau géant et ses phases
│   ├── 9-compte-pause.js      Pause, niveaux, compte à rebours, boutons de l'écran d'accueil
│   ├── 10-buggy.js            Choix du buggy (couleur et forme)
│   ├── 11-actions.js          Tirs, obstacles, vaisseaux, bombes
│   ├── 12-maj.js              Mise à jour du jeu à chaque image
│   ├── 13-dessin.js           Dessin du décor, du buggy et des messages
│   └── 14-boucle.js           Boucle principale et démarrage
└── README.md           Ce fichier
```

Le numéro de version affiché sur l'écran d'accueil est défini par la constante `VERSION` dans `js/1-config.js` : pense à le mettre à jour à chaque modification.

Les fichiers sont chargés dans l'ordre de leur numéro : si tu ajoutes un fichier, pense à le déclarer dans `index.html`, à la bonne place.

## Réglages

Au début du script, tu peux modifier ces valeurs pour changer la difficulté :

| Réglage | Valeur actuelle | Rôle |
|---|---|---|
| `NIVEAUX` | facile, normal, difficile | Vitesse, écart entre obstacles, vies, bombes, et points de vie et cadence de tir du boss de chaque niveau |
| `VITESSE_DEPART` | 3 | Vitesse de défilement au début |
| `VITESSE_FIN` | 5.5 | Vitesse atteinte à la fin du parcours |
| `DISTANCE_POINT` | 4000 | Distance entre deux points de passage |
| `POINT_FINAL` | 7 | Nombre de points de passage à franchir (7 = on gagne au point H) |
| `FORCE_SAUT` | 11.2 | Hauteur du saut |
| `GRAVITE` | 0.55 | Vitesse de retombée |

## Classement en ligne (Firebase)

Le classement est stocké dans une base **Cloud Firestore** (offre gratuite Spark de Firebase). En fin de partie, le joueur saisit un pseudo (12 caractères maximum) et son score est envoyé ; les 10 meilleurs scores s'affichent. Le meilleur score est aussi gardé sur l'appareil.

**Mise en place**

1. Créer un projet sur console.firebase.google.com, puis une base Firestore en **production mode**.
2. Dans l'onglet **Rules** de Firestore, publier ces règles :

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /scores/{id} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly(['pseudo', 'score', 'date'])
                    && request.resource.data.pseudo is string
                    && request.resource.data.pseudo.size() >= 1
                    && request.resource.data.pseudo.size() <= 12
                    && request.resource.data.score is int
                    && request.resource.data.score >= 0
                    && request.resource.data.score <= 20000
                    && request.resource.data.date == request.time;
      allow update, delete: if false;
    }
  }
}
```

3. Enregistrer une application web dans le projet et copier le bloc `firebaseConfig` dans la constante `FIREBASE_CONFIG` au début du script de `index.html`.

Le projet Firebase `astro-buggy` est déjà relié : sa configuration est renseignée dans `FIREBASE_CONFIG`. Si cette constante contenait de nouveau `A_REMPLACER`, le jeu fonctionnerait normalement, mais sans classement en ligne.

Pour vérifier les scores enregistrés : console Firebase, **Firestore > Données**, collection `scores`.

**À savoir**

- Les valeurs de `firebaseConfig` sont faites pour être visibles dans le code d'un site : la protection vient des règles ci-dessus.
- Les règles empêchent de modifier ou supprimer un score et limitent la forme des données, mais pas la triche : le code du jeu est visible par tous.
- Ne demande jamais de vrai nom : seulement un pseudo.
- Ne lie pas de compte de facturation au projet pour rester sur l'offre gratuite.

## Publier une mise à jour

À chaque modification, dans le terminal de VS Code :

```
git add .
git commit -m "Description de la modification"
git push
```

Le jeu en ligne se met à jour tout seul au bout d'une ou deux minutes. En cas d'ancienne version, recharge la page avec `Ctrl+F5`.

## Journal des modifications

- **v0.34** : ligne d'arrivée en damier après le boss, message « Mission terminée » et fondu avant la mission suivante.
- **v0.33** : retrait du bouton « Mission » de test de l'écran d'accueil.
- **v0.31** : mission 3 : décor bleu glacé, cratères plus larges, essaims plus fréquents et boss plus coriace (enchaînée après la mission 2).
- **v0.30** : le bouclier protège pendant toute sa durée (environ 10 secondes), contre les trous, les rochers, les mines et les bombes.
- **v0.29** : bouclier nettement visible (bulle bleue) avec un message quand il absorbe un coup ; tir amélioré avec des balles plus grosses et lumineuses ; temps restant affiché pour les deux bonus.
- **v0.28** : installation sur Android corrigée (icônes PNG 192 et 512 pixels, fichier d'installation simplifié).
- **v0.27** : mission 2 : après la mission 1, un nouveau décor rouge, des cratères plus larges, des essaims de vaisseaux et un vaisseau géant plus coriace. Le compte à rebours dure 5 secondes et le niveau de difficulté reste le même.
- **v0.26** : le jeu peut être installé sur l'écran d'accueil du téléphone (fichier `manifest.json`), pour qu'il s'ouvre sans barre d'adresse.
- **v0.25** : vaisseau géant encore moins coriace au niveau normal (6 points de vie) et au facile (5) ; le buggy gagne deux vies avant le combat (5 au maximum).
- **v0.24** : vaisseau géant moins coriace au niveau normal (10 points de vie, bombes plus espacées) et plus facile au niveau facile ; le niveau difficile garde les réglages précédents.
- **v0.23** : code réorganisé en plusieurs fichiers (css/ et js/), sans changement pour le joueur ; numéro de version affiché sur l'écran d'accueil.
- **v0.22** : correction de l'affichage du score en fin de partie (le panneau ne coupe plus le haut).
- **v0.21** : bonus or (1000 points, rare), vaisseau géant en trois phases, retrait du bouton Partager (le lien de la page suffit).
- **v0.20** : compte à rebours de 3 secondes avant chaque partie, bouton Partager (menu du téléphone ou copie du lien), écran de fin plus détaillé, bouton pause plus grand.
- **v0.19** : bonus remontés pour être attrapés en sautant ; pendant le combat contre le vaisseau géant, le défilement ralentit sans s'arrêter.
- **v0.18** : bonus placés à la hauteur du buggy, plus faciles à attraper.
- **v0.17** : parcours allongé jusqu'au point H, et vaisseau géant (boss) au point G à vaincre avec les tirs vers le haut.
- **v0.16** : chaque buggy a maintenant sa propre forme (classique, rapide, costaud, bulle), en plus de sa couleur.
- **v0.15** : choix du buggy (cyan, vert, rouge, jaune) sur l'écran d'accueil, mémorisé sur l'appareil.
- **v0.14** : effets visuels (explosions avec éclats, secousse de l'écran quand le buggy est touché, éclats au ramassage d'un bonus) et récapitulatif en fin de partie.
- **v0.13** : nouveaux obstacles, mines au sol (pointes rouges) et rochers qui roulent (violets), qui apparaissent avec la difficulté.
- **v0.12** : bonus (tir amélioré, bouclier, vie supplémentaire) et meilleurs scores affichés sur l'écran d'accueil.
- **v0.11** : bouton pause (⏸, touches P ou Échap), pause automatique en quittant l'onglet, choix du niveau (facile, normal, difficile) sur l'écran d'accueil.
- **v0.10** : retrait du bouton plein écran (le message du navigateur masquait le début de la partie) et premier obstacle plus tardif.
- **v0.9** : le plein écran se déclenche avec un bouton ⛶ sur l'écran d'accueil au lieu d'un déclenchement automatique, pour que le message du navigateur ne cache plus le jeu au départ.
- **v0.8** : la musique démarre dès la première partie sur téléphone, plus de message « Point A » au départ, appui long désactivé sur les boutons et le jeu.
- **v0.7** : tableau des scores partagé en ligne avec Firebase (pseudo en fin de partie, top 10), meilleur score gardé sur l'appareil, panneau de fin de partie, projet Firebase `astro-buggy` relié.
- **v0.6** : le jeu s'appelle désormais Astro Buggy (titre de la page, écran d'accueil et README).
- **v0.5** : musique originale en boucle, bruitages (saut, tir, explosion), bouton et touche pour couper le son, difficulté progressive (vitesse, obstacles et vaisseaux qui augmentent doucement), vie bonus à chaque point de passage, parcours allongé jusqu'au point F.
- **v0.4** : renommage du jeu en Moon Patrol.
- **v0.3** : mesure de la taille réelle de l'écran sur téléphone, boutons placés sur les côtés, demande de plein écran sur Android.
- **v0.2** : mode paysage sur téléphone, avec les boutons par-dessus le jeu.
- **v0.1** : première version jouable (buggy, cratères, rochers, vaisseaux et bombes, points de passage, vies, score).

## Idées pour la suite

- Ajouter des niveaux avec des décors différents.
- Régler le volume selon les retours des joueurs.
