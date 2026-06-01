// Exercício 7 - Teste de integração
// Valida se as funções combinadas (classificarAlerta + enviarNotificacao) funcionam corretamente

const { classificarAlerta } = require("../src/alerta");
const { enviarNotificacao } = require("../src/notificacao");

test("classificação + notificação", () => {
  const alerta = classificarAlerta(90);
  const resultado = enviarNotificacao(alerta);
  expect(resultado).toBe("Notificação enviada: Crítico");
});

test("classificação + notificação para alerta alto", () => {
  const alerta = classificarAlerta(65);
  const resultado = enviarNotificacao(alerta);
  expect(resultado).toBe("Notificação enviada: Alto");
});

test("classificação + notificação para alerta médio", () => {
  const alerta = classificarAlerta(45);
  const resultado = enviarNotificacao(alerta);
  expect(resultado).toBe("Notificação enviada: Médio");
});

test("classificação + notificação para alerta baixo", () => {
  const alerta = classificarAlerta(10);
  const resultado = enviarNotificacao(alerta);
  expect(resultado).toBe("Notificação enviada: Baixo");
});
