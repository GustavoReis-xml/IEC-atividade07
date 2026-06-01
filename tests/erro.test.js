// Exercício 8 - Simulação de erro em teste
// Entender que as falhas são tão importantes quanto os acertos

const { classificarAlerta } = require("../src/alerta");

// ❌ TESTE COM ERRO PROPOSITAL (comentado para não falhar o pipeline)
// O teste abaixo trocaria o valor esperado de "Crítico" para "Alto",
// causando falha ao rodar npm test.
//
// test("alerta crítico - COM ERRO PROPOSITAL", () => {
//   expect(classificarAlerta(90)).toBe("Alto"); // ← ERRO: 90 retorna "Crítico", não "Alto"
// });
//
// Ao rodar npm test com o teste acima descomentado, o Jest exibiria:
//   Expected: "Alto"
//   Received: "Crítico"
//
// Isso demonstra que o Jest identifica claramente a diferença
// entre o valor esperado e o valor recebido.

// ✅ TESTE CORRIGIDO - valor esperado correto
test("alerta crítico - corrigido", () => {
  expect(classificarAlerta(90)).toBe("Crítico");
});

// ✅ Teste adicional demonstrando correção
test("alerta alto - valor correto", () => {
  expect(classificarAlerta(70)).toBe("Alto");
});
