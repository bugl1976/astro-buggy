// Numéro de version affiché sur l'écran d'accueil : à mettre à jour à chaque modification
const VERSION = "0.26";

    // ---------- 1. Préparation ----------
    const canvas = document.getElementById("jeu");
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const SOL = 300;                    // hauteur du sol

    // ---------- 2. Réglages (modifie-les pour t'amuser !) ----------
    // Niveaux de difficulté : vitesse multiplie la vitesse, espace multiplie l'écart entre obstacles
    // et vaisseaux (plus grand = plus facile), vies donne le nombre de vies, bombes la fréquence des bombes
    const NIVEAUX = {
      facile:    { vitesse: 0.8,  espace: 1.3, vies: 5, bombes: 0.6, bossVies: 5,  bossBombes: 1.8 },
      normal:    { vitesse: 1,    espace: 1,   vies: 3, bombes: 1, bossVies: 6,  bossBombes: 1.6 },
      difficile: { vitesse: 1.25, espace: 0.8, vies: 2, bombes: 1.5, bossVies: 15, bossBombes: 1 }
    };
    let niveau = "normal";
    const VITESSE_DEPART = 3;           // vitesse au début (lente)
    const VITESSE_FIN = 5.5;            // vitesse à la fin (elle monte doucement)
    const DISTANCE_POINT = 4000;        // distance entre deux points de passage
    const POINT_FINAL = 7;              // 7 = on gagne au point H, après avoir vaincu le vaisseau géant du point G
    const FORCE_SAUT = 11.2;
    const GRAVITE = 0.55;

    // ---------- Classement en ligne : colle ici le bloc "firebaseConfig" de ta console Firebase ----------
    // Tant que les valeurs sont "A_REMPLACER", le jeu fonctionne sans classement en ligne.
    const FIREBASE_CONFIG = {
      apiKey: "AIzaSyCqeLlAqTJwXpz0-Nm9K3hhyQL14_2VwP0",
      authDomain: "astro-buggy.firebaseapp.com",
      projectId: "astro-buggy",
      storageBucket: "astro-buggy.firebasestorage.app",
      messagingSenderId: "772169873561",
      appId: "1:772169873561:web:d1dbd17afde8077fa42008"
    };

