    // ---------- Effets visuels ----------
    let particules = [], secousse = 0, detruits = { rochers: 0, vaisseaux: 0 };

    // Crée une gerbe d'éclats colorés
    function etincelles(x, y, couleur) {
      for (let k = 0; k < 14; k++) {
        const angle = Math.random() * Math.PI * 2;
        const vitesseEclat = 1 + Math.random() * 3;
        particules.push({ x: x, y: y, dx: Math.cos(angle) * vitesseEclat, dy: Math.sin(angle) * vitesseEclat,
                          vie: 30, couleur: k % 2 ? couleur : "#e63946" });
      }
    }

    // Fait avancer les éclats : ils ralentissent sous l'effet de la gravité, puis disparaissent
    function majParticules() {
      for (const p of particules) {
        p.x += p.dx;
        p.y += p.dy;
        p.dy += 0.1;
        p.vie--;
      }
      particules = particules.filter((p) => p.vie > 0);
    }

    // Décale légèrement le dessin pendant la secousse (appelée avant le dessin de chaque image)
    function secouerEcran() {
      ctx.save();
      if (secousse > 0) {
        ctx.translate((Math.random() - 0.5) * secousse, (Math.random() - 0.5) * secousse);
        secousse--;
      }
    }

