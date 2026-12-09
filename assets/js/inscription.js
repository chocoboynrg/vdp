/* VDP CT — bouton WhatsApp pré-rempli.
   Reprend ce que le capitaine a saisi dans le formulaire et ouvre
   WhatsApp avec le message déjà écrit.

   À CONFIGURER : remplacez le numéro ci-dessous par celui de
   l'organisation, au format international, sans + ni espaces.
   Exemple pour le Burkina Faso : 22670000000 */

var NUMERO_WHATSAPP = "22672544054";

(function () {
  "use strict";

  var form = document.getElementById("form-inscription");
  var bouton = document.getElementById("btn-whatsapp");
  if (!form || !bouton) return;

  function valeur(id) {
    var champ = document.getElementById(id);
    if (!champ) return "";
    return champ.value.trim();
  }

  function ligneJoueur(numero) {
    var pseudo = valeur("j" + numero + "p");
    var uid = valeur("j" + numero + "u");
    var niveau = valeur("j" + numero + "n");
    if (!pseudo && !uid && !niveau) return "";
    return numero + ". " + (pseudo || "?") + " | UID " + (uid || "?") + " | niveau " + (niveau || "?");
  }

  function construireMessage() {
    var lignes = [];

    lignes.push("INSCRIPTION LIGA CODM — VDP CT");
    lignes.push("");
    lignes.push("Équipe : " + (valeur("equipe") || "?"));
    lignes.push("Tag : " + (valeur("tag") || "?"));

    if (valeur("ville")) lignes.push("Ville : " + valeur("ville"));

    lignes.push("");
    lignes.push("Capitaine : " + (valeur("capitaine") || "?"));
    lignes.push("WhatsApp : " + (valeur("whatsapp") || "?"));
    lignes.push("Email : " + (valeur("email") || "?"));

    if (valeur("discord")) lignes.push("Discord : " + valeur("discord"));

    lignes.push("");
    lignes.push("TITULAIRES");

    for (var i = 1; i <= 5; i++) {
      var ligne = ligneJoueur(i);
      if (ligne) lignes.push(ligne);
    }

    if (valeur("remplacants")) {
      lignes.push("");
      lignes.push("REMPLAÇANTS");
      lignes.push(valeur("remplacants"));
    }

    var reglement = document.getElementById("reglement");
    var dispo = document.getElementById("dispo");

    lignes.push("");
    lignes.push("Règlement accepté : " + (reglement && reglement.checked ? "oui" : "non"));
    lignes.push("Disponible aux horaires : " + (dispo && dispo.checked ? "oui" : "non"));

    return lignes.join("\n");
  }

  bouton.addEventListener("click", function () {
    if (!valeur("equipe") || !valeur("capitaine")) {
      window.alert("Renseignez au moins le nom de l'équipe et le nom du capitaine avant d'envoyer par WhatsApp.");
      return;
    }

    var url = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(construireMessage());
    window.open(url, "_blank", "noopener");
  });
})();
