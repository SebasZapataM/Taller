const ValidarPalindromos = require('./ValidarPalindromos');

test("oso", () => {
expect(ValidarPalindromos("oso")).toBe(true);
});

test("casa", () => {
expect(ValidarPalindromos("casa")).toBe(false);
});

test("Ana mayusculas no afectar", () => {
expect(ValidarPalindromos("Ana")).toBe(true);
});

test("cadena vacia", () => {
expect(ValidarPalindromos("")).toBe(true);
});