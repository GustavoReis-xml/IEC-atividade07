// Exercício 6 - Teste unitário
// Fortalece a prática de testes isolados para a função classificarAlerta

const { classificarAlerta } = require("../src/alerta");

test("alerta alto", () => {
  expect(classificarAlerta(70)).toBe("Alto");
});

test("alerta crítico", () => {
  expect(classificarAlerta(90)).toBe("Crítico");
});

test("alerta crítico no limite (80)", () => {
  expect(classificarAlerta(80)).toBe("Crítico");
});

test("alerta alto no limite (60)", () => {
  expect(classificarAlerta(60)).toBe("Alto");
});

test("alerta médio", () => {
  expect(classificarAlerta(50)).toBe("Médio");
});

test("alerta médio no limite (40)", () => {
  expect(classificarAlerta(40)).toBe("Médio");
});

test("alerta baixo", () => {
  expect(classificarAlerta(20)).toBe("Baixo");
});

test("alerta baixo no limite (0)", () => {
  expect(classificarAlerta(0)).toBe("Baixo");
});
