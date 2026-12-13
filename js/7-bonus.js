    // ---------- Bonus ----------
    let objetsBonus = [], tirTimer = 0, bouclier = 0, prochainBonus = 700, meilleurs = [];

    // Messages temporaires (bonus ramassé, coup absorbé par le bouclier)
    let messageBonus = "", messageBonusTemps = 0, messageBonusCouleur = "#ffd166";
    function afficherMessage(texte, duree, couleur) {
      messageBonus = texte;
      messageBonusTemps = duree;
      messageBonusCouleur = couleur || "#ffd166";
    }

    // Fait avancer les bonus, gère leur durée et les ramasse
    function majBonus() {
      if (tirTimer > 0) tirTimer--;
      if (messageBonusTemps > 0) messageBonusTemps--;
      if (bouclier > 0) bouclier--;
      prochainBonus--;
      if (prochainBonus <= 0) {
        const types = ["tir", "bouclier", "vie"];
        const base = 200 + Math.random() * 12;
        objetsBonus.push({ type: Math.random() < 0.12 ? "or" : types[Math.floor(Math.random() * types.length)], x: W + 20, base: base, y: base, phase: Math.random() * 6, pris: false });
        prochainBonus = 900 + Math.random() * 600;
      }
      const zone = rectBuggy();
      for (const b of objetsBonus) {
        b.x -= vitesse * 0.6;
        b.y = b.base + Math.sin((temps + b.phase * 10) / 15) * 6;
        if (!b.pris && chevauche(zone, { x: b.x - 16, y: b.y - 16, l: 32, h: 32 })) {
          b.pris = true;
          appliquerBonus(b.type);
        }
      }
      objetsBonus = objetsBonus.filter((b) => !b.pris && b.x > -30);
    }

    function appliquerBonus(type) {
      bip(500, 1000, 0.2, "triangle", 0.15);
      afficherMessage(type === "tir" ? "Tir amélioré : la balle traverse les rochers !" : type === "bouclier" ? "Bouclier activé : un coup sera absorbé" : type === "vie" ? "+1 vie" : "+1000 points", 150, type === "or" ? "#ffd60a" : type === "tir" ? "#ff9f1c" : "#4cc9f0");
      bonusRamasses++;
      etincelles(buggy.x + buggy.l / 2, buggy.y - 20, type === "or" ? "#ffd60a" : "#4cc9f0");
      if (type === "tir") tirTimer = 480;          // environ 8 secondes
      if (type === "bouclier") bouclier = 600;     // environ 10 secondes, encaisse un coup
      if (type === "vie") vies = Math.min(5, vies + 1);
      if (type === "or") points += 1000;
    }

