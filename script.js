/****************************************************
 * CHANGEUR DE COULEUR
 * Description : Change la couleur d'une boîte
 * lorsque l'utilisateur clique sur un bouton
 ****************************************************/

// Attendre que le DOM soit chargé
document.addEventListener("DOMContentLoaded", function () {

    // Sélection des éléments
    const colorBox = document.getElementById("color-box");
    const button = document.getElementById("change-color-btn");

    // Fonction pour générer une couleur aléatoire (hex)
    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";

        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }

        return color;
    }

    // Événement au clic sur le bouton
    button.addEventListener("click", function () {
        const newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;

        console.log("Nouvelle couleur :", newColor); // test console
    });

});
