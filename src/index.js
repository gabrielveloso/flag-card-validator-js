/**
 * Detector de Bandeira de Cartão de Crédito - Versão Simplificada
 * Retorna apenas a bandeira do cartão baseado no número
 */

function detectarBandeiraCartao(numeroCartao) {
  // Padrões das principais bandeiras de cartão
  const bandeiras = {
    visa: {
      padrao: /^4[0-9]{12,18}$/,
      nome: "Visa",
    },
    mastercard: {
      padrao:
        /^5[1-5][0-9]{14}$|^2(?:2(?:2[1-9]|[3-9][0-9])|[3-6][0-9][0-9]|7(?:[01][0-9]|20))[0-9]{12}$/,
      nome: "MasterCard",
    },
    amex: {
      padrao: /^3[47][0-9]{13}$/,
      nome: "American Express",
    },
    discover: {
      padrao: /^6(?:011|5[0-9]{2})[0-9]{12}$/,
      nome: "Discover",
    },
    dinersclub: {
      padrao: /^3(?:0[0-5]|[68][0-9])[0-9]{11}$/,
      nome: "Diners Club",
    },
    jcb: {
      padrao: /^(?:2131|1800|35\d{3})\d{11}$/,
      nome: "JCB",
    },
    elo: {
      padrao:
        /^((636368|438935|504175|451416|636297)\d{10}|(5067|4576|4011)\d{12})$/,
      nome: "Elo",
    },
  };

  if (!numeroCartao) return null;

  // Remove espaços, traços
  const numeroLimpo = numeroCartao.replace(/[\s-]/g, "");

  // Verifica se contém apenas dígitos
  if (!/^\d+$/.test(numeroLimpo)) return null;

  // Testa contra cada padrão de bandeira
  for (const bandeira of Object.values(bandeiras)) {
    if (bandeira.padrao.test(numeroLimpo)) {
      return bandeira.nome;
    }
  }

  return null; // Bandeira não reconhecida
}

// Exemplo de uso
function exemploDeUso() {
  console.log("🎯 Detector de Bandeira de Cartão Simplificado\n");

  // Números de teste para cada bandeira
  const numerosExemplo = [
    "4532015112830366", // Visa
    "5555555555554444", // MasterCard
    "378282246310005", // American Express
    "6011111111111117", // Discover
    "30569309025904", // Diners Club
    "3530111333300000", // JCB
    "5066991111111118", // Elo
    "1234567890", // Inválido
  ];

  numerosExemplo.forEach((numero) => {
    const bandeira = detectarBandeiraCartao(numero);
    console.log(`${numero} → ${bandeira || "Bandeira não reconhecida"}`);
  });
}

// Exportar para uso em outros módulos
if (typeof module !== "undefined" && module.exports) {
  module.exports = detectarBandeiraCartao;
} else {
  // Ambiente do navegador
  window.detectarBandeiraCartao = detectarBandeiraCartao;
}

// Executar exemplo se este arquivo for executado diretamente
if (typeof require !== "undefined" && require.main === module) {
  exemploDeUso();
}
