// Exercício 1 - Teste de integração completo
// Valida a execução conjunta das funções classificarAlerta + enviarNotificacao

const { processarAlerta } = require("../src/processamento");

test("processamento completo de alerta crítico", () => {
  const resultado = processarAlerta(90);
  expect(resultado).toBe("Notificação enviada: Crítico");
});

test("processamento completo de alerta alto", () => {
  const resultado = processarAlerta(70);
  expect(resultado).toBe("Notificação enviada: Alto");
});

test("processamento completo de alerta médio", () => {
  const resultado = processarAlerta(50);
  expect(resultado).toBe("Notificação enviada: Médio");
});

test("processamento completo de alerta baixo", () => {
  const resultado = processarAlerta(20);
  expect(resultado).toBe("Notificação enviada: Baixo");
});
