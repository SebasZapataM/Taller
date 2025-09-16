function ContarVocales(texto) {
    const vocales = "aeiouáéíóú";
    let contador = 0;
    for (let i = 0; i < texto.length; i++) {
        if (vocales.includes(texto[i].toLowerCase())) {
            contador++;
        }
    }
    return contador;
}
module.exports = ContarVocales;
