/**
 * Classifica o nível de alerta com base no valor recebido.
 * @param {number} nivel - Valor numérico do alerta (0-100)
 * @returns {string} Classificação do alerta: "Crítico", "Alto", "Médio" ou "Baixo"
 */
function classificarAlerta(nivel) {
  if (nivel >= 80) return "Crítico";
  if (nivel >= 60) return "Alto";
  if (nivel >= 40) return "Médio";
  return "Baixo";
}

module.exports = { classificarAlerta };
