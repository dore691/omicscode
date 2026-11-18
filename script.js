
const formulaire = document.getElementById("contact-form");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const sujet = document.getElementById("sujet").value;
    const message = document.getElementById("message").value;

    // À remplacer par une adresse professionnelle
   const destinataire = "omicscode1811@gmail.com";

    const objet = encodeURIComponent(
        "OMICScode - " + sujet
    );

    const contenu = encodeURIComponent(
        "Nom : " + nom + "\n" +
        "Email : " + email + "\n\n" +
        "Message :\n" + message
    );

    window.location.href =
        "mailto:" + destinataire +
        "?subject=" + objet +
        "&body=" + contenu;
});
