const CalcularPromedioNotas = require('./CalcularPromedioNotas');

test("Promedio de 3 notas: 3, 4, 5 = 4", () => {
    expect(CalcularPromedioNotas([3, 4, 5])).toBe(4);
});

test("Promedio una nota: 10 = 10", () => {
    expect(CalcularPromedioNotas([10])).toBe(10);
});

test("Promedio sin notas = 0", () => {  
    expect(CalcularPromedioNotas([])).toBe(0);
});

test("Promedio de 2 notas con decimales: 2.5, 3.5 = 3", () => {
    expect(CalcularPromedioNotas([2.5, 3.5])).toBe(3);
});