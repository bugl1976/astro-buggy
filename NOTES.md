# Notes de reprise du projet Astro Buggy

Ce fichier sert à reprendre le projet dans une nouvelle conversation avec une IA. Il complète le README, qui décrit le jeu et sa structure.

## Contexte de la personne

- Débutante en programmation, sur Windows, avec VS Code, Git et GitHub.
- Veut des explications pas à pas, avec des commandes à copier. Elle n'a pas de lecteur de code avancé.
- Compte GitHub gratuit. Dépôt public `astro-buggy`, jeu en ligne sur GitHub Pages.
- Projet Firebase gratuit `astro-buggy` (offre Spark, sans carte bancaire). Ne pas lier de compte de facturation.
- Ne pas demander ni stocker de données personnelles. Les pseudos des joueurs sont les seules données saisies.

## Fonctionnement du travail

- Les modifications sont envoyées au format de fichiers complets à télécharger, puis commitées avec Git dans le dossier du projet.
- À chaque modification : mettre à jour le numéro `VERSION` dans `js/1-config.js`, le journal dans le README, et ce fichier si une décision change.
- Le jeu n'a jamais été testé sur un vrai téléphone par l'IA : toujours demander les retours concrets de la personne (appareil, ce qui gêne, ce qui est trop facile ou trop dur).
- Les modifications sont faites par remplacement ciblé dans les fichiers, avec vérification de la syntaxe JavaScript (`node --check`).

## État actuel du jeu (version 0.33)

- Titre « Astro Buggy », version affichée en haut à gauche de l'écran d'accueil.
- Code découpé : `index.html`, `css/style.css`, et `js/` (fichiers numérotés dans l'ordre de chargement).
- Parcours de A à H, en trois missions. Au point G de chaque mission, un vaisseau géant en trois phases doit être vaincu pour continuer.
- Mission 2 : enchaînée automatiquement après la mission 1 (compte à rebours de 5 s). Décor rouge (palette `DECORS` dans `js/13-dessin.js`), cratères plus larges, essaims de vaisseaux, boss rouge plus coriace. Mission 3 : décor bleu glacé, essaims plus fréquents, boss plus coriace. Score, vies et niveau conservés. Variable `mission` et constante `NB_MISSIONS` dans `js/2-etat-commandes.js`.
- Niveaux de difficulté : facile, normal, difficile (réglés dans `NIVEAUX`).
- Quatre buggies (couleur et forme), choix mémorisé sur l'appareil.
- Bonus : tir amélioré (T), bouclier (B), vie (+), or (\$, 1000 points, rare).
- Classement en ligne (top 10 en fin de partie, top 5 sur l'écran d'accueil) via Firebase Firestore. Règles de sécurité publiées dans le README.
- Musique et bruitages générés par le navigateur. Bouton et touche M pour couper le son.
- Compte à rebours de trois secondes, pause (⏸, touche P ou Échap, pause automatique en quittant l'onglet).

## Décisions prises

- Pas de bouton plein écran : le message du navigateur masquait le début de la partie.
- Pas de bouton Partager : le lien de la page suffit.
- Le nom du jeu vient du jeu d'origine Moon Patrol (Irem) pour l'inspiration, mais le code, les graphismes et la musique sont originaux. Ne pas reproduire la musique d'origine.
- Le boss ralentit le défilement sans l'arrêter.
- Un prototype Godot a été fait dans un dépôt séparé (`astro-buggy-godot`) pour tester le moteur. La version web reste le jeu principal. Les nouveaux jeux (casse-briques néon, etc.) se font dans leurs propres projets et leurs propres conversations.

## Prochaines étapes envisagées

- Retours des testeurs (en attente au moment de l'écriture de ce fichier).
- Tester la mission 3 et son boss, puis équilibrer selon les retours.
- Équilibrage selon les retours : difficulté, boss, fréquence des bonus.

## Points de vigilance techniques

- Les scripts sont chargés sans modules pour que le jeu fonctionne en double-clic sur `index.html`. Ne pas passer à `type="module"`.
- Les variables sont partagées entre les fichiers JavaScript : l'ordre de chargement compte.
- Le dépôt GitHub doit rester public pour GitHub Pages gratuit.
- L'adresse du jeu : `https://ton-pseudo.github.io/astro-buggy/`.
