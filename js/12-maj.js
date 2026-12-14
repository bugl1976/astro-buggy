    // ---------- 6. Mise à jour (60 fois par seconde) ----------
    function mettreAJour() {
      if (etat === "jeu" && compte > 0) { compte--; return; }
      if (etat !== "jeu") return;
      temps++;
      const avancement = distance / (DISTANCE_POINT * POINT_FINAL);
      // Mission 2 : elle commence à mi-difficulté. Le niveau choisi reste le même (vitesse, vies, bombes).
      difficulte = Math.min(1, mission === 3 ? 0.75 + avancement * 0.25 : mission === 2 ? 0.5 + avancement * 0.5 : avancement);
      vitesse = (VITESSE_DEPART + (VITESSE_FIN - VITESSE_DEPART) * difficulte) * NIVEAUX[niveau].vitesse;
      if (boss) vitesse *= 0.6;   // le défilement ralentit pendant le combat
      if (finMission > 0) vitesse *= 0.5;   // on ralentit doucement après la ligne d'arrivée
      distance += vitesse;
      if (invincible > 0) invincible--;
      if (cooldownTir > 0) cooldownTir--;
      if (messageTemps > 0) messageTemps--;
      if (messageMission > 0) messageMission--;
      if (toucheTir && cooldownTir === 0) tirer();

      // Saut et gravité
      if (buggy.y < SOL || buggy.vy < 0) {
        buggy.vy += GRAVITE;
        buggy.y += buggy.vy;
        if (buggy.y >= SOL) { buggy.y = SOL; buggy.vy = 0; }
      }

      // Nouveaux obstacles
      prochainObstacle -= vitesse;
      if (prochainObstacle <= 0) {
        creerObstacle();
        prochainObstacle = (460 - difficulte * 170 + Math.random() * 160) * NIVEAUX[niveau].espace;
      }

      // Déplacement et collisions des obstacles
      for (const o of obstacles) {
        o.x -= vitesse;
        if (o.roule) o.x -= 1.5;
        if (invincible > 0 || bouclier > 0) continue;   // le bouclier protège pendant toute sa durée
        if (o.type === "cratere" && buggy.y >= SOL) {
          const centre = buggy.x + buggy.l / 2;
          if (centre > o.x + 14 && centre < o.x + o.l - 14) perdreVie();
        }
        if ((o.type === "rocher" || o.type === "mine") && chevauche(rectBuggy(), { x: o.x, y: SOL - o.h, l: o.l, h: o.h })) {
          perdreVie();
        }
      }
      obstacles = obstacles.filter((o) => o.x + o.l > -20);

      // Balles
      for (const b of balles) {
        if (b.type === "devant") b.x += 10; else b.y -= 9;
      }
      for (const b of balles) {
        if (b.type === "devant") {
          for (const o of obstacles) {
            if ((o.type === "rocher" || o.type === "mine") && b.x > o.x && b.x < o.x + o.l && b.y > SOL - o.h) {
              o.x = -1000;           // le rocher est détruit
              if (tirTimer === 0) b.x = W + 100;         // la balle disparaît
              points += 50;
              detruits.rochers++;
              explosion(o.x + 1000 + o.l / 2, SOL - 10);
            }
          }
        } else {
          for (const v of vaisseaux) {
            if (b.x > v.x - 4 && b.x < v.x + 34 && b.y > v.y - 6 && b.y < v.y + 16) {
              v.mort = true;
              b.y = -100;
              points += 100;
              detruits.vaisseaux++;
              explosion(v.x + 15, v.y + 5);
            }
          }
        }
      }
      balles = balles.filter((b) => b.x < W + 50 && b.y > -20 && !(b.type === "devant" && b.x > b.depart + 260));
      vaisseaux = vaisseaux.filter((v) => !v.mort);

      // Vaisseaux ennemis
      prochainVaisseau--;
      if (prochainVaisseau <= 0) {
        if (difficulte >= 0.08) {
          // Mission 2 : parfois un essaim de trois vaisseaux
          const nombre = mission >= 2 && Math.random() < (mission === 3 ? 0.7 : 0.5) ? 3 : 1;
          for (let k = 0; k < nombre; k++) {
            vaisseaux.push({ x: W + 30 + k * 44, yBase: 40 + Math.random() * 80, y: 60, vx: -(vitesse + 0.5 + Math.random()), phase: Math.random() * 6, bombe: false });
          }
        }
        prochainVaisseau = (260 - difficulte * 130 + Math.random() * 100) * NIVEAUX[niveau].espace;
      }
      for (const v of vaisseaux) {
        v.x += v.vx;
        v.y = v.yBase + Math.sin((temps + v.phase * 10) / 20) * 15;
        // Il lâche une bombe quand il approche du buggy
        if (!v.bombe && v.x < buggy.x + 240 && v.x > buggy.x + 40 && Math.random() < (0.015 + difficulte * 0.04) * NIVEAUX[niveau].bombes) {
          v.bombe = true;
          bombes.push({ x: v.x + 15, y: v.y + 14, dx: v.vx * 0.6 });
        }
      }
      vaisseaux = vaisseaux.filter((v) => v.x > -50);

      // Bombes
      for (const b of bombes) { b.x += b.dx; b.y += 2.5 + difficulte * 1.2; }
      for (const b of bombes) {
        if (b.y >= SOL) { explosion(b.x, SOL - 4); b.mort = true; }
        else if (invincible === 0 && bouclier === 0 && chevauche(rectBuggy(), { x: b.x - 4, y: b.y - 4, l: 8, h: 8 })) {
          b.mort = true;
          perdreVie();
        }
      }
      bombes = bombes.filter((b) => !b.mort && b.x > -20);

      // Explosions
      majBonus();
      majParticules();
      majBoss();
      for (const e of explosions) e.age++;
      explosions = explosions.filter((e) => e.age < 20);

      // Points de passage
      if (distance >= (section + 1) * DISTANCE_POINT && !(boss && section >= POINT_FINAL - 1)) {
        section++;
        messageTemps = 120;
        points += 200;
        if (vies < 5) vies++;      // une vie bonus à chaque point de passage
        if (section === POINT_FINAL - 1 && !bossFait && !boss) lancerBoss();
      }

      // Ligne d'arrivée franchie : pause pour bien voir la fin, puis mission suivante
      if (ligne !== null && !boss && distance >= ligne && finMission === 0) finMission = 150;
      if (finMission > 0) {
        finMission--;
        if (finMission === 0) {
          if (mission < NB_MISSIONS) missionSuivante();
          else etat = "gagne";
        }
      }
    }

