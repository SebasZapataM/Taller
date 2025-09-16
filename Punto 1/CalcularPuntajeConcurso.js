function CalcularPuntajeConcurso(respuesta1, respuesta2, respuesta3, respuesta4, respuesta5) {
    const respuestasCorrectas = ["A", "B", "C", "D", "E"];
    let puntaje = 0;
    let respuestasJugador = [respuesta1, respuesta2, respuesta3, respuesta4, respuesta5];
    let correctas = 0;
    let bonus = 5;

    for (let i = 0; i < respuestasJugador.length; i++) {
        if (respuestasJugador[i] === respuestasCorrectas[i]) {
            correctas++;
        }
    }

    puntaje = (correctas * 10) - ((5 - correctas) * 2);

    if(puntaje < 0) {
        puntaje = 0;
    }
    if (correctas === 5) {
        puntaje += bonus;
    }
    return puntaje;
}

module.exports = CalcularPuntajeConcurso;