    // ---------- 7. Dessin ----------
    // Un décor par mission : mission 1 (la Lune), mission 2 (une planète rouge), mission 3 (une planète glacée)
    const DECORS = [
      { ciel: "#1a0b2e", planete: "#6a4c93", montagne1: "#3a1c71", montagne2: "#5b2a86", sol: "#b5651d", solSombre: "#8c4a12", cratere: "#1a0b2e" },
      { ciel: "#2a0a0a", planete: "#e76f51", montagne1: "#5c1a1a", montagne2: "#7f2b1f", sol: "#9c3d1a", solSombre: "#6b2410", cratere: "#2a0505" },
      { ciel: "#0b1d33", planete: "#90e0ef", montagne1: "#1d3557", montagne2: "#274c77", sol: "#cfe8f5", solSombre: "#8ecae6", cratere: "#0b1d33" }
    ];
    function montagnes(decalage, base, amplitude, periode, couleur) {
      ctx.fillStyle = couleur;
      ctx.beginPath();
      ctx.moveTo(0, SOL);
      for (let x = 0; x <= W; x += 8) {
        const y = SOL - base - Math.abs(Math.sin((x + decalage) / periode)) * amplitude
                  - Math.abs(Math.sin((x + decalage) / (periode * 0.37))) * amplitude * 0.3;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, SOL);
      ctx.closePath();
      ctx.fill();
    }

    // Dessine le buggy choisi. La zone de collision reste la même pour toutes les formes.
    function dessinerBuggy() {
      if (invincible > 0 && Math.floor(invincible / 6) % 2 === 0) return;   // clignote
      const forme = ["classique", "rapide", "costaud", "bulle"][buggyChoisi] || "classique";
      if (forme === "rapide") dessinerRapide();
      else if (forme === "costaud") dessinerCostaud();
      else if (forme === "bulle") dessinerBulle();
      else dessinerBuggyClassique();
    }

    // Une roue qui tourne (la ligne sombre bouge avec la distance parcourue)
    function roue(cx, cy, r) {
      ctx.fillStyle = "#e8e0f5";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      const a = distance / 6;
      ctx.strokeStyle = "#1a0b2e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - Math.cos(a) * r * 0.7, cy - Math.sin(a) * r * 0.7);
      ctx.lineTo(cx + Math.cos(a) * r * 0.7, cy + Math.sin(a) * r * 0.7);
      ctx.stroke();
    }

    // Vert : carrosserie basse, cabine en pointe, aileron, grandes roues
    function dessinerRapide() {
      const x = buggy.x, y = buggy.y, c = BUGGIES[buggyChoisi];
      ctx.fillStyle = c.corps;
      ctx.fillRect(x, y - 18, buggy.l, 8);
      ctx.fillStyle = c.cabine;
      ctx.beginPath();
      ctx.moveTo(x + 12, y - 18);
      ctx.lineTo(x + 30, y - 28);
      ctx.lineTo(x + buggy.l - 8, y - 18);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#e8e0f5";
      ctx.fillRect(x - 2, y - 26, 4, 8);                 // aileron
      ctx.fillRect(x + buggy.l - 2, y - 16, 10, 3);      // canon
      roue(x + 12, y - 7, 8);
      roue(x + buggy.l - 12, y - 7, 8);
    }

    // Rouge : carrosserie haute, dôme de cabine, quatre petites roues, double canon
    function dessinerCostaud() {
      const x = buggy.x, y = buggy.y, c = BUGGIES[buggyChoisi];
      ctx.fillStyle = c.corps;
      ctx.fillRect(x, y - 24, buggy.l, 16);
      ctx.fillStyle = c.cabine;
      ctx.beginPath();
      ctx.arc(x + 26, y - 24, 10, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#e8e0f5";
      ctx.fillRect(x + buggy.l - 2, y - 18, 10, 3);      // double canon
      ctx.fillRect(x + buggy.l - 2, y - 12, 10, 3);
      for (const rx of [x + 8, x + 18, x + 34, x + 44]) roue(rx, y - 5, 5);
    }

    // Jaune : carrosserie ronde, bulle de cockpit, antenne avec voyant
    function dessinerBulle() {
      const x = buggy.x, y = buggy.y, c = BUGGIES[buggyChoisi];
      ctx.fillStyle = c.corps;
      ctx.beginPath();
      ctx.ellipse(x + 26, y - 16, 24, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c.cabine;
      ctx.beginPath();
      ctx.arc(x + 26, y - 18, 12, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = "#e8e0f5";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 26, y - 30);
      ctx.lineTo(x + 26, y - 38);
      ctx.stroke();
      ctx.fillStyle = "#ff595e";
      ctx.beginPath();
      ctx.arc(x + 26, y - 38, 3, 0, Math.PI * 2);
      ctx.fill();
      roue(x + 10, y - 5, 6);
      roue(x + buggy.l - 10, y - 5, 6);
    }

    function dessinerBuggyClassique() {
      if (invincible > 0 && Math.floor(invincible / 6) % 2 === 0) return;   // clignote
      const x = buggy.x, y = buggy.y;
      // Corps
      ctx.fillStyle = BUGGIES[buggyChoisi].corps;
      ctx.fillRect(x, y - 22, buggy.l, 12);
      ctx.fillStyle = BUGGIES[buggyChoisi].cabine;
      ctx.fillRect(x + 14, y - 30, 20, 9);
      // Canon
      ctx.fillStyle = "#e8e0f5";
      ctx.fillRect(x + buggy.l - 2, y - 19, 10, 3);
      ctx.fillRect(x + 28, y - 36, 3, 8);
      // Roues
      ctx.fillStyle = "#e8e0f5";
      for (const rx of [x + 9, x + buggy.l / 2, x + buggy.l - 9]) {
        ctx.beginPath();
        ctx.arc(rx, y - 6, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#1a0b2e";
        ctx.lineWidth = 2;
        const a = distance / 6;
        ctx.beginPath();
        ctx.moveTo(rx - Math.cos(a) * 5, y - 6 - Math.sin(a) * 5);
        ctx.lineTo(rx + Math.cos(a) * 5, y - 6 + Math.sin(a) * 5);
        ctx.stroke();
      }
    }

    // Ligne d'arrivée en damier, qui défile jusqu'au buggy
function dessinerLigneArrivee() {
      if (ligne === null) return;
      const x = buggy.x + (ligne - distance);
      if (x < -30 || x > W + 30) return;
      const haut = SOL - 120;
      for (let j = 0; j < 8; j++) {
        for (let i = 0; i < 2; i++) {
          ctx.fillStyle = (i + j) % 2 === 0 ? "#f4efff" : "#1a0b2e";
          ctx.fillRect(x + i * 12, haut + j * 15, 12, 15);
        }
      }
    }

    function dessiner() {
      const D = DECORS[mission - 1] || DECORS[0];
      // Ciel et étoiles
      ctx.fillStyle = D.ciel;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#f4efff";
      for (const e of etoiles) {
        const x = ((e.x - distance * 0.05 * e.t) % W + W) % W;
        ctx.fillRect(x, e.y, e.t, e.t);
      }
      // Grosse planète
      ctx.fillStyle = D.planete;
      ctx.beginPath();
      ctx.arc(580, 90, 46, 0, Math.PI * 2);
      ctx.fill();

      // Montagnes lointaines (lentes) puis proches (plus rapides)
      montagnes(distance * 0.15, 20, 60, 90, D.montagne1);
      montagnes(distance * 0.4, 0, 38, 60, D.montagne2);

      // Sol
      ctx.fillStyle = D.sol;
      ctx.fillRect(0, SOL, W, H - SOL);
      ctx.fillStyle = D.solSombre;
      for (let x = -((distance) % 60); x < W; x += 60) ctx.fillRect(x, SOL + 24, 20, 3);

      // Cratères
      ctx.fillStyle = D.cratere;
      for (const o of obstacles) {
        if (o.type !== "cratere") continue;
        ctx.beginPath();
        ctx.ellipse(o.x + o.l / 2, SOL, o.l / 2, 24, 0, 0, Math.PI);
        ctx.fill();
      }
      ctx.fillStyle = "#ffd166";
      ctx.fillRect(0, SOL - 2, W, 2);

      // Rochers
      ctx.fillStyle = "#9a8c98";
      for (const o of obstacles) {
        if (o.type !== "rocher") continue;
        ctx.fillStyle = o.roule ? "#c77dff" : "#9a8c98";
        ctx.beginPath();
        ctx.moveTo(o.x, SOL);
        ctx.lineTo(o.x + o.l * 0.2, SOL - o.h);
        ctx.lineTo(o.x + o.l * 0.8, SOL - o.h * 0.85);
        ctx.lineTo(o.x + o.l, SOL);
        ctx.closePath();
        ctx.fill();
      }

      dessinerBoss();
      dessinerCompte();
      // Mines : pointes rouges au sol
      for (const o of obstacles) {
        if (o.type !== "mine") continue;
        ctx.fillStyle = "#ff595e";
        for (let k = 0; k < 4; k++) {
          const px = o.x + 4 + k * 5;
          ctx.beginPath();
          ctx.moveTo(px - 3, SOL);
          ctx.lineTo(px, SOL - o.h);
          ctx.lineTo(px + 3, SOL);
          ctx.closePath();
          ctx.fill();
        }
      }
      dessinerLigneArrivee();
      dessinerBuggy();

      // Bonus qui tombent
      ctx.textAlign = "center";
      for (const b of objetsBonus) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 12, 0, Math.PI * 2);
        ctx.fillStyle = b.type === "or" ? "#ffd60a" : b.type === "tir" ? "#ffd166" : b.type === "bouclier" ? "#4cc9f0" : "#e63946";
        ctx.fill();
        ctx.fillStyle = "#0d0221";
        ctx.font = "bold 14px Verdana";
        ctx.fillText(b.type === "or" ? "$" : b.type === "tir" ? "T" : b.type === "bouclier" ? "B" : "+", b.x, b.y + 5);
      }
      // Bouclier : bulle bleue translucide qui pulse
      if (bouclier > 0) {
        const pulse = 1 + Math.sin(temps / 6) * 0.05;
        ctx.fillStyle = "rgba(76, 201, 240, 0.25)";
        ctx.beginPath();
        ctx.arc(buggy.x + buggy.l / 2, buggy.y - 18, 36 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#4cc9f0";
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      // Balles : plus grosses et lumineuses avec le tir amélioré
      for (const b of balles) {
        const ameliore = tirTimer > 0 && b.type === "devant";
        ctx.fillStyle = ameliore ? "#ff9f1c" : "#ffd166";
        ctx.shadowColor = ameliore ? "#ff9f1c" : "transparent";
        ctx.shadowBlur = ameliore ? 12 : 0;
        if (b.type === "devant") ctx.fillRect(b.x, b.y - (ameliore ? 1 : 0), ameliore ? 14 : 8, ameliore ? 5 : 3);
        else ctx.fillRect(b.x, b.y, 3, 8);
      }
      ctx.shadowBlur = 0;

      // Vaisseaux
      for (const v of vaisseaux) {
        ctx.fillStyle = "#e63946";
        ctx.beginPath();
        ctx.ellipse(v.x + 15, v.y + 8, 17, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffb3b8";
        ctx.beginPath();
        ctx.arc(v.x + 15, v.y + 4, 6, Math.PI, 0);
        ctx.fill();
      }

      // Bombes
      ctx.fillStyle = "#f4efff";
      for (const b of bombes) { ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, Math.PI * 2); ctx.fill(); }

      // Explosions
      for (const p of particules) {
        ctx.globalAlpha = Math.max(0, p.vie / 30);
        ctx.fillStyle = p.couleur;
        ctx.fillRect(p.x, p.y, 3, 3);
      }
      ctx.globalAlpha = 1;
      for (const e of explosions) {
        ctx.strokeStyle = e.age < 10 ? "#ffd166" : "#e63946";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.age * 2.6, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Affichage : score, vies, avancement
      ctx.fillStyle = "#f4efff";
      ctx.font = "bold 16px Verdana";
      ctx.textAlign = "left";
      ctx.fillText("Score : " + (points + Math.floor(distance / 10)), 14, 26);
      ctx.fillText("Vies : " + (vies > 0 ? vies : 0), 14, 48);
      if (tirTimer > 0) { ctx.fillStyle = "#ff9f1c"; ctx.fillText("Tir amélioré : " + Math.ceil(tirTimer / 60) + " s", 14, 70); }
      if (bouclier > 0) { ctx.fillStyle = "#4cc9f0"; ctx.fillText("Bouclier : " + Math.ceil(bouclier / 60) + " s", 14, 92); }
      ctx.textAlign = "right";
      ctx.fillText("Point " + String.fromCharCode(65 + section) + " → " + String.fromCharCode(65 + POINT_FINAL), W - 14, 26);
      const avance = Math.min(1, (distance - section * DISTANCE_POINT) / DISTANCE_POINT);
      ctx.fillStyle = "#2d1b4e";
      ctx.fillRect(W - 154, 36, 140, 8);
      ctx.fillStyle = "#ff9f1c";
      ctx.fillRect(W - 154, 36, 140 * avance, 8);

      // Messages
      ctx.textAlign = "center";
      if (etat === "jeu" && messageTemps > 0 && temps > 0) {
        ctx.fillStyle = "#ffd166";
        ctx.font = "bold 28px Verdana";
        ctx.fillText("Point " + String.fromCharCode(65 + section), W / 2, 150);
      }
      // Bannière d'entrée dans la mission 2
      if (etat === "jeu" && messageMission > 0) {
        ctx.fillStyle = "#ff9f1c";
        ctx.font = "bold 34px Verdana";
        ctx.fillText("Mission " + mission, W / 2, H / 2 - 60);
      }
      // Fin de mission : message, puis fondu vers la mission suivante
      if (etat === "jeu" && finMission > 0) {
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffd166";
        ctx.font = "bold 34px Verdana";
        ctx.fillText("Mission " + mission + " terminée !", W / 2, H / 2 - 60);
        if (finMission < 40) {
          ctx.fillStyle = "rgba(13, 2, 33, " + (1 - finMission / 40) + ")";
          ctx.fillRect(0, 0, W, H);
        }
      }
      // Message de bonus ou de bouclier
      if (messageBonusTemps > 0 && etat === "jeu") {
        ctx.textAlign = "center";
        ctx.fillStyle = messageBonusCouleur;
        ctx.font = "bold 20px Verdana";
        ctx.fillText(messageBonus, W / 2, H / 2 - 100);
      }
      if (etat !== "jeu") {
        ctx.fillStyle = "rgba(13, 2, 33, 0.8)";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#f4efff";
        ctx.font = "bold 36px Verdana";
        const titre = etat === "titre" ? "Astro Buggy" : etat === "pause" ? "Pause" : etat === "gagne" ? "Mission accomplie !" : "Fin de mission";
        ctx.fillText(titre, W / 2, H / 2 - 30);
        ctx.font = "18px Verdana";
        if (etat !== "titre") ctx.fillText("Score : " + (points + Math.floor(distance / 10)), W / 2, H / 2 + 6);
        ctx.fillText(etat === "titre" ? "Saute les cratères, détruis les rochers et les vaisseaux." : "", W / 2, H / 2 + 6);
        ctx.fillText(etat === "pause" ? "Espace ou P pour reprendre" : "Espace, touche ou appui pour " + (etat === "titre" ? "commencer" : "rejouer"), W / 2, H / 2 + 44);
      if (etat === "titre" && meilleurs.length) {
        ctx.font = "bold 15px Verdana";
        ctx.fillText("Meilleurs scores", W / 2, 250);
        ctx.font = "15px Verdana";
        meilleurs.forEach((m, i) => ctx.fillText((i + 1) + ". " + m.pseudo + " : " + m.score, W / 2, 270 + i * 18));
      }
      }
    }

// Numéro de version, discret, sur l'écran d'accueil
function dessinerVersion() {
  if (etat !== "titre") return;
  // Étiquette en haut à gauche, sur fond sombre pour bien ressortir
  ctx.font = "bold 18px Verdana";
  ctx.textAlign = "left";
  const texte = "Version " + VERSION;
  const largeur = ctx.measureText(texte).width;
  ctx.fillStyle = "rgba(13, 2, 33, 0.85)";
  ctx.fillRect(10, 10, largeur + 16, 32);
  ctx.fillStyle = "#ffd166";
  ctx.fillText(texte, 18, 33);
}
