    // ---------- Classement et meilleur score ----------
    let tempsFin = 0, etatAffiche = "titre", scoreFinal = 0, scoreEnvoye = false;
    const panneauFin = document.getElementById("fin");
    const champPseudo = document.getElementById("pseudo");
    const btnEnvoyer = document.getElementById("btnEnvoyer");
    const messageFin = document.getElementById("finMessage");
    const listeClassement = document.getElementById("classement");

    // Connexion à la base en ligne, seulement si elle est configurée et si la bibliothèque est chargée
    let db = null;
    try {
      if (typeof firebase !== "undefined" && FIREBASE_CONFIG.projectId !== "A_REMPLACER") {
        firebase.initializeApp(FIREBASE_CONFIG);
        db = firebase.firestore();
      }
    } catch (e) { db = null; }

    // Mémoire du navigateur (meilleur score et pseudo), avec protection en cas d'erreur
    function lire(cle) { try { return localStorage.getItem(cle); } catch (e) { return null; } }
    function ecrire(cle, valeur) { try { localStorage.setItem(cle, valeur); } catch (e) { /* tant pis */ } }

    function scoreActuel() { return points + Math.floor(distance / 10); }

