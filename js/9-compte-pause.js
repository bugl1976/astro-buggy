    // ---------- Compte à rebours, partage, menu ----------
    let compte = 0, bonusRamasses = 0;
    const menuTitre = document.getElementById("menuTitre");

    // Affiche 3, 2, 1 avant chaque partie
    function dessinerCompte() {
      if (etat === "jeu" && compte > 0) {
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffd166";
        ctx.font = "bold 64px Verdana";
        ctx.fillText(String(Math.ceil(compte / 60)), W / 2, H / 2 + 20);
      }
    }


