const ContarVocales = require('./ContarVocales');

test("hola", () => {
    expect(ContarVocales("hola")).toBe(2);
});
test("rhythm", () => {
    expect(ContarVocales("rhythm")).toBe(0);
});
test("Educación", () => {
    expect(ContarVocales("Educación")).toBe(5);
});