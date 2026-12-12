    // ---------- 8. Boucle : pas fixe pour que la vitesse soit la même sur tous les écrans ----------
    let dernier = null;
    let cumul = 0;
    function boucle(instant) {
      if (dernier === null) dernier = instant;
      cumul += Math.min(instant - dernier, 100);
      dernier = instant;
      while (cumul >= 1000 / 60) {
        mettreAJour();
        cumul -= 1000 / 60;
      }
      surveillerEtat();
      secouerEcran();
      dessiner();
      dessinerVersion();
      ctx.restore();
      requestAnimationFrame(boucle);
    }

    // Initialisation pour l'écran de titre
    nouvellePartie();
    etat = "titre";
    majBoutonsEcran();
    chargerClassement();
    requestAnimationFrame(boucle);
  