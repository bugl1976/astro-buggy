    // ---------- 3. État du jeu ----------
    let etat = "titre";                 // "titre", "jeu", "perdu" ou "gagne"
    let vies, points, distance, section, temps, vitesse, difficulte = 0;
    let obstacles, balles, vaisseaux, bombes, explosions;
    let prochainObstacle, prochainVaisseau, cooldownTir, invincible, messageTemps;
    let toucheTir = false;
    let mission = 1, messageMission = 0;   // mission 1, puis 2, puis 3
    const NB_MISSIONS = 3;
    let ligne = null;                      // distance de la ligne d'arrivée (fixée quand le boss est vaincu)
    let finMission = 0;                    // pause de fin de mission, en images

    const buggy = { x: 110, y: SOL, vy: 0, l: 52 };

    // Étoiles du ciel (position aléatoire, tirées une seule fois)
    const etoiles = Array.from({ length: 50 }, () => ({
      x: Math.random() * W, y: Math.random() * 200, t: Math.random() * 1.5 + 0.5
    }));

    function nouvellePartie() {
      vies = NIVEAUX[niveau].vies;
      points = 0;
      distance = 0;
      section = 0;
      temps = 0;
      vitesse = VITESSE_DEPART;
      obstacles = [];
      balles = [];
      vaisseaux = [];
      bombes = [];
      explosions = [];
      prochainObstacle = 900;
      prochainVaisseau = 300;
      cooldownTir = 0;
      invincible = 0;
      messageTemps = 0;
      objetsBonus = [];
      tirTimer = 0;
      bouclier = 0;
      prochainBonus = 700;
      particules = [];
      detruits = { rochers: 0, vaisseaux: 0 };
      boss = null;
      bossFait = false;
      messageBoss = 0;
      compte = 180;
      bonusRamasses = 0;
      mission = 1;
      messageMission = 0;
      ligne = null;
      finMission = 0;
      buggy.y = SOL;
      buggy.vy = 0;
      etat = "jeu";
      demarrerMusique();
    }

    // Mission 2 : démarre juste après la mission 1. Le score, les vies et le niveau de difficulté sont gardés.
    function missionSuivante() {
      points += Math.floor(distance / 10);   // on garde les points de la distance parcourue
      mission++;
      distance = 0;
      section = 0;
      vitesse = VITESSE_DEPART;
      obstacles = [];
      balles = [];
      vaisseaux = [];
      bombes = [];
      explosions = [];
      particules = [];
      prochainObstacle = 900;
      prochainVaisseau = 300;
      boss = null;
      bossFait = false;
      messageBoss = 0;
      messageTemps = 0;
      messageMission = 240;
      ligne = null;
      finMission = 0;
      compte = 300;          // 5 secondes avant de repartir
      invincible = 100;
      buggy.y = SOL;
      buggy.vy = 0;
      bip(400, 800, 0.3, "triangle", 0.2);
    }

    // ---------- 4. Commandes ----------
    function sauter() {
      if (etat !== "jeu") { relancer(); return; }
      if (buggy.y >= SOL && buggy.vy === 0) { buggy.vy = -FORCE_SAUT; bip(300, 650, 0.16, "square", 0.12); }
    }

    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT") return;   // on tape un pseudo : le jeu ne réagit pas
      if (e.code === "Space" || e.code === "ArrowUp") { e.preventDefault(); if (!e.repeat) sauter(); }
      if (e.code === "KeyX" || e.code === "Enter") { e.preventDefault(); toucheTir = true; if (!e.repeat) relancer(); }
    });
    document.addEventListener("keyup", (e) => {
      if (e.code === "KeyX" || e.code === "Enter") toucheTir = false;
    });

    // Boutons à l'écran (téléphone)
    const btnSaut = document.getElementById("btnSaut");
    const btnTir = document.getElementById("btnTir");
    btnSaut.addEventListener("pointerdown", (e) => { e.preventDefault(); sauter(); });
    btnTir.addEventListener("pointerdown", (e) => { e.preventDefault(); toucheTir = true; relancer(); });
    btnTir.addEventListener("pointerup", () => { toucheTir = false; });
    btnTir.addEventListener("pointerleave", () => { toucheTir = false; });
    canvas.addEventListener("pointerdown", () => { relancer(); });

    // Taille réelle de l'écran visible (la barre d'adresse du téléphone en retire une partie)
    function ajusterTaille() {
      const r = document.documentElement.style;
      r.setProperty("--w", window.innerWidth + "px");
      r.setProperty("--h", window.innerHeight + "px");
    }
    window.addEventListener("resize", ajusterTaille);
    window.addEventListener("orientationchange", ajusterTaille);
    ajusterTaille();


