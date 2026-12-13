    // ---------- Choix du buggy ----------
    const BUGGIES = [
      { nom: "cyan",  corps: "#4cc9f0", cabine: "#a8e6f7" },
      { nom: "vert",  corps: "#70e000", cabine: "#b5f77a" },
      { nom: "rouge", corps: "#e63946", cabine: "#ffb3b8" },
      { nom: "jaune", corps: "#ffd166", cabine: "#fff1c1" }
    ];
    const btnBuggy = document.getElementById("btnBuggy");
    // Le choix est mémorisé sur l'appareil
    let buggyChoisi = parseInt(lire("astroBuggyChoix") || "0", 10) || 0;
    if (buggyChoisi < 0 || buggyChoisi >= BUGGIES.length) buggyChoisi = 0;

    function changerBuggy() {
      buggyChoisi = (buggyChoisi + 1) % BUGGIES.length;
      ecrire("astroBuggyChoix", String(buggyChoisi));
      majBoutonsEcran();
    }

    // ---------- Pause et niveaux de difficulté ----------
    const btnPause = document.getElementById("btnPause");
    const btnNiveau = document.getElementById("btnNiveau");
    const btnMission = document.getElementById("btnMission");
    const ORDRE_NIVEAUX = ["facile", "normal", "difficile"];

    // Met le jeu en pause, ou le reprend
    function basculerPause() {
      if (etat === "jeu") etat = "pause";
      else if (etat === "pause") etat = "jeu";
      btnPause.textContent = etat === "pause" ? "▶" : "⏸";
    }
    btnPause.addEventListener("pointerdown", (e) => { e.preventDefault(); basculerPause(); });

    // Pause automatique quand on quitte l'onglet ou l'application
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && etat === "jeu") basculerPause();
    });

    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.repeat) return;
      if (e.code === "KeyP" || e.code === "Escape") basculerPause();
      if (e.code === "KeyN" && etat === "titre") changerNiveau();
      if (e.code === "KeyB" && etat === "titre") changerBuggy();
    });

    // Le niveau se choisit sur l'écran d'accueil, et les boutons ne s'affichent que là où ils servent
    function majBoutonsEcran() {
      btnNiveau.textContent = "Niveau : " + niveau;
      btnNiveau.hidden = etat !== "titre";
      btnBuggy.hidden = etat !== "titre";
      btnBuggy.textContent = "Buggy : " + BUGGIES[buggyChoisi].nom;
      btnMission.hidden = etat !== "titre";
      btnMission.textContent = "Mission : " + missionDepart;
      menuTitre.hidden = etat !== "titre";
      btnPause.hidden = etat === "titre" || etat === "perdu" || etat === "gagne";
    }
    function changerNiveau() {
      niveau = ORDRE_NIVEAUX[(ORDRE_NIVEAUX.indexOf(niveau) + 1) % ORDRE_NIVEAUX.length];
      majBoutonsEcran();
    }
    btnNiveau.addEventListener("pointerdown", (e) => { e.preventDefault(); changerNiveau(); });
    btnBuggy.addEventListener("pointerdown", (e) => { e.preventDefault(); changerBuggy(); });
    // Mission de départ (pour tester) : 1, puis 2, puis 3
    function changerMission() {
      missionDepart = missionDepart % NB_MISSIONS + 1;
      majBoutonsEcran();
    }
    btnMission.addEventListener("pointerdown", (e) => { e.preventDefault(); changerMission(); });

    // Relance une partie, mais pas dans la seconde qui suit la fin
    function relancer() {
      if (etat === "pause") { basculerPause(); return; }
      if (etat === "jeu") return;
      if (etat !== "titre" && performance.now() - tempsFin < 800) return;
      nouvellePartie();
    }

    // Appelée à chaque image : détecte le début et la fin d'une partie
    function surveillerEtat() {
      if (etat === etatAffiche) return;
      etatAffiche = etat;
      majBoutonsEcran();
      if (etat === "perdu" || etat === "gagne") {
        tempsFin = performance.now();
        finDePartie();
      } else {
        panneauFin.hidden = true;
      }
    }

    function finDePartie() {
      scoreFinal = scoreActuel();
      scoreEnvoye = false;
      document.getElementById("finTitre").textContent = etat === "gagne" ? "Mission accomplie !" : "Fin de mission";
      document.getElementById("finScore").textContent = "Score : " + scoreFinal;
      const ancien = parseInt(lire("astroBuggyMeilleur") || "0", 10) || 0;
      const record = scoreFinal > ancien;
      if (record) ecrire("astroBuggyMeilleur", String(scoreFinal));
      document.getElementById("finRecord").textContent = record
        ? "Nouveau record sur cet appareil !"
        : "Meilleur score sur cet appareil : " + ancien;
      const secondes = Math.floor(temps / 60);
      document.getElementById("finRecap").innerHTML = [
        "Temps : " + Math.floor(secondes / 60) + " min " + (secondes % 60) + " s",
        "Rochers et mines détruits : " + detruits.rochers,
        "Vaisseaux abattus : " + detruits.vaisseaux,
        "Vaisseau géant vaincu : " + (bossFait ? "oui" : "non"),
        "Bonus ramassés : " + bonusRamasses,
        "Vies restantes : " + Math.max(0, vies),
        "Mission atteinte : " + mission,
        "Parcours : " + (etat === "gagne" ? "jusqu'au point H" : "jusqu'au point " + String.fromCharCode(65 + section))
      ].join("<br>");
      document.getElementById("saisie").hidden = !db;
      document.getElementById("blocClassement").hidden = !db;
      champPseudo.value = lire("astroBuggyPseudo") || "";
      btnEnvoyer.disabled = false;
      messageFin.textContent = "";
      listeClassement.textContent = "";
      panneauFin.hidden = false;
      chargerClassement();
    }

    // Affiche les 10 meilleurs scores de la base
    async function chargerClassement() {
      if (!db) return;
      try {
        const resultat = await db.collection("scores").orderBy("score", "desc").limit(10).get();
        meilleurs = resultat.docs.slice(0, 5).map((d) => d.data());
        listeClassement.textContent = "";
        resultat.forEach((doc) => {
          const d = doc.data();
          const li = document.createElement("li");
          li.textContent = d.pseudo + " : " + d.score;   // textContent : le texte des joueurs n'est jamais interprété comme du code
          listeClassement.appendChild(li);
        });
        if (resultat.empty) {
          const li = document.createElement("li");
          li.textContent = "Aucun score pour l'instant";
          listeClassement.appendChild(li);
        }
      } catch (e) {
        listeClassement.textContent = "Classement indisponible pour le moment.";
      }
    }

    // Envoie le score dans la base
    async function envoyerScore() {
      if (scoreEnvoye || !db) return;
      const pseudo = champPseudo.value.replace(/\s+/g, " ").trim().slice(0, 12);
      if (!pseudo) { messageFin.textContent = "Choisis un pseudo (12 caractères maximum)."; return; }
      ecrire("astroBuggyPseudo", pseudo);
      btnEnvoyer.disabled = true;
      messageFin.textContent = "Envoi en cours...";
      try {
        await db.collection("scores").add({
          pseudo: pseudo,
          score: scoreFinal,
          date: firebase.firestore.FieldValue.serverTimestamp()
        });
        scoreEnvoye = true;
        messageFin.textContent = "Score enregistré !";
        chargerClassement();
      } catch (e) {
        btnEnvoyer.disabled = false;
        messageFin.textContent = "Envoi impossible pour le moment, réessaie plus tard.";
      }
    }

    btnEnvoyer.addEventListener("click", envoyerScore);
    champPseudo.addEventListener("keydown", (e) => { if (e.key === "Enter") envoyerScore(); });
    document.getElementById("btnRejouer").addEventListener("click", () => nouvellePartie());

