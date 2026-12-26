// Réglages du site : c'est le seul fichier à modifier au quotidien.
window.SITE = {
  // Numéros au format international, sans « + » ni espaces. Le premier reçoit les demandes WhatsApp et SMS.
  telephones: [
    { nom: "Houssem", numero: "213540948598", affichage: "0540 94 85 98" },
    { nom: "Chihab", numero: "213557933653", affichage: "0557 93 36 53" },
  ],

  // Adresse email qui reçoit les demandes. Vide = le bouton « Envoyer par email » reste caché.
  // Au premier envoi, FormSubmit envoie un lien d'activation à cette adresse : il faut cliquer dessus une fois.
  email: "driouaammar7@gmail.com",

  // Heures d'ouverture par jour : [ouverture, fermeture], ou null si le magasin est fermé ce jour-là.
  horaires: {
    samedi: ["08:00", "19:00"],
    dimanche: ["08:00", "19:00"],
    lundi: ["08:00", "19:00"],
    mardi: ["08:00", "19:00"],
    mercredi: ["08:00", "19:00"],
    jeudi: ["08:00", "19:00"],
    vendredi: ["14:00", "19:00"],
  },

  // Fermetures exceptionnelles, au format AAAA-MM-JJ. Exemple : ["2027-01-01"]
  datesFermees: [],
};
