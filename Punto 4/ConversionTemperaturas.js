function ConversionTemperaturas(valor, unidadOrigen, unidadDestino) {
    if (unidadOrigen === "C" && unidadDestino === "F") {
        return (valor * 9/5) + 32;
    } else if (unidadOrigen === "F" && unidadDestino === "C") {
        return (valor - 32) * 5/9;
    }
}
module.exports = ConversionTemperaturas;
