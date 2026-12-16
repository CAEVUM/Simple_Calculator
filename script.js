/*
    ============================================
    FICHIER JAVASCRIPT DE LA CALCULATRICE
    ============================================

    Rappel important sur la liaison HTML ↔ JS :

    1. Dans le HTML, chaque bouton a un attribut onclick="nomDeFonction()"
       → Quand on clique, le navigateur cherche cette fonction dans ce fichier JS.

    2. Pour modifier l'écran, on utilise :
       document.getElementById("display")
       → Ça récupère l'élément HTML qui a id="display".

    3. Ensuite on peut lire ou modifier sa valeur avec .value
*/

// =====================================================
// FONCTION 1 : Ajouter un caractère à l'écran
// =====================================================
// Cette fonction est appelée par presque tous les boutons :
// chiffres (0-9), opérateurs (+ - * /) et le point (.)
//
// Exemple dans le HTML :
// <button onclick="appendToDisplay('7')">7</button>
// → Au clic, on appelle appendToDisplay avec le texte '7'

function appendToDisplay(value) {
    // On récupère l'élément HTML de l'écran grâce à son id
    const display = document.getElementById("display");

    // On ajoute le caractère reçu à la fin de ce qui est déjà écrit
    display.value = display.value + value;
}


// =====================================================
// FONCTION 2 : Tout effacer (bouton AC)
// =====================================================
// AC = All Clear
// Appelée par : <button onclick="clearAll()">AC</button>

function clearAll() {
    const display = document.getElementById("display");

    // On remet simplement la valeur de l'écran à une chaîne vide
    display.value = "";
}


// =====================================================
// FONCTION 3 : Effacer le dernier caractère (bouton DC)
// =====================================================
// DC = Delete Character (ou Delete Last)
// Appelée par : <button onclick="deleteLast()">DC</button>

function deleteLast() {
    const display = document.getElementById("display");

    // .slice(0, -1) veut dire :
    // "prends toute la chaîne sauf le dernier caractère"
    display.value = display.value.slice(0, -1);
}


// =====================================================
// FONCTION 4 : Calculer le résultat (bouton =)
// =====================================================
// Appelée par : <button onclick="calculate()">=</button>
//
// On utilise eval() qui évalue une expression mathématique
// écrite sous forme de texte.
// Exemple : eval("12+5") → donne 17
//
// Attention : eval() est simple pour apprendre, mais
// en vrai projet on éviterait de l'utiliser pour des raisons
// de sécurité. Ici c'est parfait pour une calculatrice locale.

function calculate() { // only pbm here is : it doesn t respect the order of calculations () -> */ -> +-
    // I need to reverify that pbm later
    const display = document.getElementById("display");

    try {
        // On demande à JavaScript de calculer ce qui est écrit
        // eval() is quite an equivalent of parse, it parses directly what s written in the inpuut and calculates it ... 
        // might not be very secure thought but easy peasy ... 
        const result = eval(display.value);

        // On affiche le résultat
        display.value = result;
    } catch (error) {
        // Si l'expression est incorrecte (ex: 5++3),
        // on affiche "Erreur" au lieu de planter
        display.value = "Erreur" + error;
    }
}
