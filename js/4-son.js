    // ---------- Son : musique composée pour ce jeu (style jeu d'arcade) et bruitages ----------
    let audio = null, volume = null, bruit = null, sonActif = true;
    let pasMusique = 0, prochainTemps = 0;
    const DUREE_PAS = 0.2;                       // durée d'une croche, en secondes
    const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);   // numéro de note -> fréquence

    // Quatre mesures de huit pas : La mineur, Fa, Do, Sol
    const BASSES = [45, 41, 48, 43];
    const MELODIE = [
      69, null, 72, null, 76, null, 72, 69,
      65, null, 69, null, 72, null, 69, 65,
      67, null, 72, null, 76, null, 79, 76,
      74, null, 71, null, 67, null, 71, 74
    ];

    function demarrerMusique() {
      try {
        if (!audio) {
          audio = new (window.AudioContext || window.webkitAudioContext)();
          volume = audio.createGain();
          volume.gain.value = sonActif ? 0.5 : 0;
          volume.connect(audio.destination);
          // Un petit bruit blanc, utilisé pour le charleston
          bruit = audio.createBuffer(1, Math.floor(audio.sampleRate * 0.1), audio.sampleRate);
          const d = bruit.getChannelData(0);
          for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
          setInterval(planifierMusique, 50);
        }
        if (audio.state === "suspended") audio.resume();
        pasMusique = 0;
        prochainTemps = audio.currentTime + 0.1;
      } catch (e) { /* pas de son possible : le jeu continue sans */ }
    }

    function note(freq, debut, duree, type, vol) {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, debut);
      gain.gain.exponentialRampToValueAtTime(0.001, debut + duree);
      osc.connect(gain);
      gain.connect(volume);
      osc.start(debut);
      osc.stop(debut + duree + 0.02);
    }

    function grosseCaisse(t) {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(40, t + 0.12);
      gain.gain.setValueAtTime(0.7, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      osc.connect(gain);
      gain.connect(volume);
      osc.start(t);
      osc.stop(t + 0.2);
    }

    function charleston(t) {
      const src = audio.createBufferSource();
      const filtre = audio.createBiquadFilter();
      const gain = audio.createGain();
      src.buffer = bruit;
      filtre.type = "highpass";
      filtre.frequency.value = 7000;
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      src.connect(filtre);
      filtre.connect(gain);
      gain.connect(volume);
      src.start(t);
      src.stop(t + 0.05);
    }

    // Prépare les notes un peu à l'avance pour que le rythme reste régulier
    function planifierMusique() {
      if (!audio) return;
      if (audio.state !== "running" || etat !== "jeu") {
        prochainTemps = Math.max(prochainTemps, audio.currentTime + 0.1);   // la musique s'arrête hors partie
        return;
      }
      while (prochainTemps < audio.currentTime + 0.25) {
        const pas = pasMusique % 32;
        const dansMesure = pas % 8;
        const racine = BASSES[Math.floor(pas / 8)];
        note(mtof(dansMesure === 2 || dansMesure === 6 ? racine + 12 : racine), prochainTemps, DUREE_PAS * 0.9, "triangle", 0.5);
        const m = MELODIE[pas];
        if (m) note(mtof(m), prochainTemps, DUREE_PAS * 1.4, "square", 0.12);
        if (dansMesure % 4 === 0) grosseCaisse(prochainTemps);
        if (dansMesure % 2 === 1) charleston(prochainTemps);
        pasMusique++;
        prochainTemps += DUREE_PAS;
      }
    }

    // Petits bruitages : la fréquence glisse de "debut" à "fin"
    function bip(debut, fin, duree, type, vol) {
      if (!audio || audio.state !== "running") return;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const t = audio.currentTime;
      osc.type = type;
      osc.frequency.setValueAtTime(debut, t);
      osc.frequency.exponentialRampToValueAtTime(fin, t + duree);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duree);
      osc.connect(gain);
      gain.connect(volume);
      osc.start(t);
      osc.stop(t + duree + 0.02);
    }

    // Sur téléphone, le son n'est autorisé qu'une fois le doigt relevé :
    // tant que le contexte audio est bloqué, on tente de le débloquer à chaque contact
    function deverrouillerAudio() {
      if (audio && audio.state === "suspended" && !document.hidden) {
        const promesse = audio.resume();
        if (promesse && promesse.catch) promesse.catch(() => {});
      }
    }
    ["pointerup", "touchend", "click", "keydown"].forEach((nom) => document.addEventListener(nom, deverrouillerAudio));

    // Bouton et touche M : couper ou remettre le son
    const btnSon = document.getElementById("btnSon");
    function basculerSon() {
      sonActif = !sonActif;
      btnSon.textContent = sonActif ? "🔊" : "🔇";
      if (volume) volume.gain.value = sonActif ? 0.5 : 0;
    }
    btnSon.addEventListener("pointerdown", (e) => { e.preventDefault(); basculerSon(); });
    document.addEventListener("keydown", (e) => { if (e.code === "KeyM" && e.target.tagName !== "INPUT") basculerSon(); });
    // Pas de son quand l'onglet est caché
    document.addEventListener("visibilitychange", () => {
      if (!audio) return;
      if (document.hidden) audio.suspend(); else audio.resume();
    });

