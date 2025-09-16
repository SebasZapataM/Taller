function ValidarPalindromos(cadena) {
    cadena = cadena.toLowerCase().replace(/[^a-z0-9]/g, "");
    let izquierda = 0;
    let derecha = cadena.length - 1;

    while (izquierda < derecha) {
        if (cadena[izquierda] !== cadena[derecha]) {
            return false;
        }
        izquierda++;
        derecha--;
    }
    return true;
}

module.exports = ValidarPalindromos;