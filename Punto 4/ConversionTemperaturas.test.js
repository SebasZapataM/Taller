const ConversionTemperaturas = require('./ConversionTemperaturas');

test("0 Celsius a Fahrenheit = 32", () => {
    expect(ConversionTemperaturas(0, "C", "F")).toBe(32);
});

test("100 Celsius a Fahrenheit = 212", () => {
    expect(ConversionTemperaturas(100, "C", "F")).toBe(212);
});

test("-40 Celsius a Fahrenheit = -40", () => {
    expect(ConversionTemperaturas(-40, "C", "F")).toBe(-40);
});
