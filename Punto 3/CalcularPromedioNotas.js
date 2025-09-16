function CalcularPromedioNotas(notas) {
    if (notas.length === 0) return 0;

    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    return suma / notas.length;
}

module.exports = CalcularPromedioNotas;