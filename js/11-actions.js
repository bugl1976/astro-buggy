    // ---------- 5. Actions du jeu ----------
    function tirer() {
      // Un tir devant et un tir vers le haut, comme dans le jeu d'origine
      balles.push({ type: "devant", x: buggy.x + buggy.l, y: buggy.y - 16, depart: buggy.x + buggy.l });
      balles.push({ type: "haut", x: buggy.x + buggy.l * 0.6, y: buggy.y - 30 });
      cooldownTir = 18;
      bip(900, 300, 0.08, "square", 0.08);
    }

    function creerObstacle() {
      const tirage = Math.random();
      if (difficulte >= 0.25 && tirage < 0.2) { obstacles.push({ type: "mine", x: W + 20, l: 22, h: 18 }); return; }
      if (difficulte >= 0.4 && tirage < 0.4) { obstacles.push({ type: "rocher", roule: true, x: W + 20, l: 26, h: 26 }); return; }
      if (mission === 2 && Math.random() < 0.4) { obstacles.push({ type: "cratere", x: W + 20, l: 100 + difficulte * 30 + Math.random() * 20 }); return; }
      if (Math.random() < 0.5) {
        obstacles.push({ type: "cratere", x: W + 20, l: 60 + difficulte * 25 + Math.random() * 15 });
      } else {
        obstacles.push({ type: "rocher", x: W + 20, l: 24 + Math.random() * 10, h: 16 + difficulte * 8 + Math.random() * 10 });
      }
    }

    function explosion(x, y) { explosions.push({ x, y, age: 0 }); bip(220, 40, 0.3, "sawtooth", 0.15); etincelles(x, y, "#ffd166"); }

    function perdreVie() {
      if (bouclier > 0) {
        // Le bouclier absorbe le coup : la vie ne bouge pas, on le signale
        bouclier = 0;
        invincible = 100;
        obstacles = obstacles.filter((o) => o.x > buggy.x + 400);
        etincelles(buggy.x + buggy.l / 2, buggy.y - 20, "#4cc9f0");
        afficherMessage("Bouclier : coup absorbé !", 120, "#4cc9f0");
        return;
      }
      secousse = 18;
      vies--;
      explosion(buggy.x + buggy.l / 2, buggy.y - 15);
      // On dégage la zone devant le buggy pour qu'il puisse repartir
      obstacles = obstacles.filter((o) => o.x > buggy.x + 400);
      bombes = [];
      buggy.y = SOL;
      buggy.vy = 0;
      invincible = 100;
      if (vies <= 0) etat = "perdu";
    }

    // Rectangle du buggy, utilisé pour les collisions
    function rectBuggy() { return { x: buggy.x + 4, y: buggy.y - 30, l: buggy.l - 8, h: 30 }; }
    function chevauche(a, b) {
      return a.x < b.x + b.l && a.x + a.l > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    }

