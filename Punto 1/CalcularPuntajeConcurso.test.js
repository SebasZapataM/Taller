const CalcularPuntajeConcurso = require('./CalcularPuntajeConcurso');


test("Jugador con 3 correctas y 2 incorrectas = 26 puntos", () => {
expect(CalcularPuntajeConcurso("A", "B", "C", "X", "Y")).toBe(26);
});

test("Jugador con 5 correctas = 50 puntos + 5 bonus", () => {
expect(CalcularPuntajeConcurso("A", "B", "C", "D", "E")).toBe(55);
});

test("Jugador con todas incorrectas = 0 puntos", () => {
expect(CalcularPuntajeConcurso("X", "Y", "Z", "W", "V")).toBe(0);
});

test("Jugador sin respuestas = 0 puntos", () => {
expect(CalcularPuntajeConcurso("", "", "", "", "")).toBe(0);
});

test("Caso borde: 1 correcta y 4 incorrectas = 10 puntos", () => {
expect(CalcularPuntajeConcurso("A", "X", "Y", "Z", "W")).toBe(2);
});