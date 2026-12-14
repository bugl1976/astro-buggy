    // ---------- Vaisseau géant (boss) ----------
    let boss = null, bossFait = false, messageBoss = 0;

    // Le vaisseau géant arrive au point G
    function lancerBoss() {
      vies = Math.min(5, vies + 2);   // on reprend des forces avant le combat
      boss = { x: W + 60, y: 70, l: 72, h: 34, hp: NIVEAUX[niveau].bossVies + (mission === 2 ? 4 : mission === 3 ? 8 : 0), max: NIVEAUX[niveau].bossVies + (mission === 2 ? 4 : mission === 3 ? 8 : 0), tir: 120, phase: 1 };
      messageBoss = 180;
    }

    function majBoss() {
      if (messageBoss > 0) messageBoss--;
      if (!boss) return;
      // Les phases : plus le boss est abîmé, plus il attaque vite
      const part = boss.hp / boss.max;
      const phaseNow = part > 2 / 3 ? 1 : part > 1 / 3 ? 2 : 3;
      if (phaseNow !== boss.phase) {
        boss.phase = phaseNow;
        messageBoss = 150;
        etincelles(boss.x + boss.l / 2, boss.y + boss.h / 2, "#ffd166");
      }
      // Il se place au-dessus du buggy et oscille, de plus en plus vite
      const vitesseSuivi = [0.05, 0.08, 0.12][boss.phase - 1];
      const cible = buggy.x + buggy.l / 2 - boss.l / 2 + Math.sin(temps / (boss.phase === 3 ? 35 : 60)) * 80;
      boss.x += (cible - boss.x) * vitesseSuivi;
      boss.y = 70 + Math.sin(temps / 40) * 12;
      // Il lâche des bombes : droit vers le bas en phase 1, visées vers le buggy ensuite, deux à la fois en phase 3
      boss.tir--;
      if (boss.tir <= 0) {
        const intervalle = [115, 75, 50][boss.phase - 1] * NIVEAUX[niveau].bossBombes * (mission === 2 ? 0.8 : mission === 3 ? 0.65 : 1);
        boss.tir = intervalle * (0.7 + Math.random() * 0.6);
        const bx = boss.x + boss.l / 2, by = boss.y + boss.h;
        if (boss.phase === 3) { tirerBombe(bx, by, -0.8); tirerBombe(bx, by, 0.8); }
        else tirerBombe(bx, by, 0);
      }
      // Les tirs vers le haut le touchent
      for (const b of balles) {
        if (b.type === "haut" && b.y > boss.y && b.y < boss.y + boss.h && b.x > boss.x && b.x < boss.x + boss.l) {
          b.y = -100;
          boss.hp--;
          points += 30;
          etincelles(b.x, boss.y + boss.h, "#c77dff");
          if (boss.hp <= 0) tuerBoss();
          break;
        }
      }
    }

    // Lâche une bombe ; en phase 2 et 3, elle est visée vers le buggy
    function tirerBombe(bx, by, decalage) {
      const vitesseChute = 2.5 + difficulte * 1.2;
      const frames = (SOL - by) / vitesseChute;
      const visee = boss.phase >= 2 ? (buggy.x + buggy.l / 2 - bx) / frames : 0;
      bombes.push({ x: bx, y: by, dx: visee + decalage });
    }

    function tuerBoss() {
      for (let k = 0; k < 5; k++) explosion(boss.x + Math.random() * boss.l, boss.y + Math.random() * boss.h);
      etincelles(boss.x + boss.l / 2, boss.y + boss.h / 2, "#ffd166");
      points += 1000;
      detruits.vaisseaux++;
      bombes = [];
      boss = null;
      bossFait = true;
      // La ligne d'arrivée est au point H, ou juste devant le buggy s'il l'a déjà dépassé
      ligne = Math.max(POINT_FINAL * DISTANCE_POINT, distance + 700);
    }

    function dessinerBoss() {
      if (boss) {
        const x = boss.x, y = boss.y, l = boss.l, h = boss.h;
        ctx.fillStyle = boss.phase === 3 ? "#7a0000" : mission === 3 ? "#48cae4" : mission === 2 ? "#e4572e" : "#7b2cbf";
        ctx.beginPath();
        ctx.ellipse(x + l / 2, y + h / 2, l / 2, h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#c77dff";
        ctx.beginPath();
        ctx.arc(x + l / 2, y + h / 2 - 4, 14, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#ffd166";
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.arc(x + 14 + k * 15, y + h - 6, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        // Barre de vie
        ctx.fillStyle = "#2d1b4e";
        ctx.fillRect(x, y - 12, l, 6);
        ctx.fillStyle = "#ff595e";
        ctx.fillRect(x, y - 12, l * boss.hp / boss.max, 6);
      }
      if (messageBoss > 0) {
        ctx.textAlign = "center";
        ctx.fillStyle = "#ff595e";
        ctx.font = "bold 22px Verdana";
        ctx.fillText(boss && boss.phase > 1 ? "Phase " + boss.phase + " !" : "Vaisseau géant !", W / 2, 130);
      }
    }

