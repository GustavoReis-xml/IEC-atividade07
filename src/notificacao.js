/**
 * Envia uma notificação com base na classificação do alerta.
 * @param {string} classificacao - Classificação do alerta (ex: "Crítico", "Alto")
 * @returns {string} Mensagem de notificação enviada
 */
function enviarNotificacao(classificacao) {
  return `Notificação enviada: ${classificacao}`;
}

module.exports = { enviarNotificacao };
