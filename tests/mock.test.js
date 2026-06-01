// Exercício 2 - Mock de função externa
// Simula chamadas externas com Jest usando jest.fn()

test("simulação de envio", () => {
  const api = { enviar: jest.fn(() => "Simulado!") };

  const resposta = api.enviar();

  expect(resposta).toBe("Simulado!");
  expect(api.enviar).toHaveBeenCalled();
  expect(api.enviar).toHaveBeenCalledTimes(1);
});

test("mock com múltiplas chamadas", () => {
  const api = { enviar: jest.fn(() => "Simulado!") };

  api.enviar("dados1");
  api.enviar("dados2");

  expect(api.enviar).toHaveBeenCalledTimes(2);
  expect(api.enviar).toHaveBeenCalledWith("dados1");
  expect(api.enviar).toHaveBeenCalledWith("dados2");
});

test("mock com retorno dinâmico", () => {
  const api = {
    enviar: jest.fn()
      .mockReturnValueOnce("Primeira chamada")
      .mockReturnValueOnce("Segunda chamada"),
  };

  expect(api.enviar()).toBe("Primeira chamada");
  expect(api.enviar()).toBe("Segunda chamada");
});
