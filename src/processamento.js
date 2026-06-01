const { classificarAlerta } = require("./alerta");
const { enviarNotificacao } = require("./notificacao");

/**
 * Processa um alerta de ponta a ponta:
 * classifica o nível e envia a notificação correspondente.
 * @param {number} nivel - Valor numérico do alerta (0-100)
 * @returns {string} Resultado do processamento completo
 */
function processarAlerta(nivel) {
  const classificacao = classificarAlerta(nivel);
  const resultado = enviarNotificacao(classificacao);
  return resultado;
}

module.exports = { processarAlerta };
