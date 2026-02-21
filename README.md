# 💳 Detector de Bandeira de Cartão

Um detector simples e eficiente para identificar bandeiras de cartão de crédito baseado no número do cartão.

## 🚀 Características

- ✅ **Simples e leve** - Apenas uma função para detectar bandeiras
- 🎯 **Focado** - Retorna apenas o nome da bandeira
- 🔧 **Sem dependências** - JavaScript puro
- 🌐 **Compatível** - Browser e Node.js
- 📱 **Responsivo** - Remove espaços e traços automaticamente

## 📋 Bandeiras Suportadas

| Bandeira             | Padrão de Início                 | Tamanho       | Status |
| -------------------- | -------------------------------- | ------------- | ------ |
| **Visa**             | `4`                              | 13-19 dígitos | ✅     |
| **MasterCard**       | `51-55` ou `2221-2720`           | 16 dígitos    | ✅     |
| **American Express** | `34` ou `37`                     | 15 dígitos    | ✅     |
| **Discover**         | `6011` ou `65`                   | 16 dígitos    | ✅     |
| **Diners Club**      | `300-305`, `36`, `38`            | 14 dígitos    | ✅     |
| **JCB**              | `2131`, `1800`, `35`             | 15-16 dígitos | ✅     |
| **Elo**              | `636368`, `438935`, `5067`, etc. | 16 dígitos    | ✅     |

## 📖 Como Usar

### Node.js

```javascript
const detectarBandeiraCartao = require("./src/index.js");

// Exemplo básico
const bandeira = detectarBandeiraCartao("4532015112830366");
console.log(bandeira); // "Visa"

// Com espaços (são removidos automaticamente)
const bandeira2 = detectarBandeiraCartao("5555 5555 5555 4444");
console.log(bandeira2); // "MasterCard"

// Cartão não reconhecido
const bandeira3 = detectarBandeiraCartao("1234567890");
console.log(bandeira3); // null
```

### Browser

```html
<script src="src/index.js"></script>
<script>
  const bandeira = detectarBandeiraCartao("378282246310005");
  console.log(bandeira); // "American Express"
</script>
```

## 🧪 Executar Exemplos

```bash
cd src
node index.js
```

**Saída esperada:**

```
🎯 Detector de Bandeira de Cartão Simplificado

4532015112830366 → Visa
5555555555554444 → MasterCard
378282246310005 → American Express
6011111111111117 → Discover
30569309025904 → Diners Club
3530111333300000 → JCB
5066991111111118 → Elo
1234567890 → Bandeira não reconhecida
```

## 📚 API

### `detectarBandeiraCartao(numeroCartao)`

**Parâmetros:**

- `numeroCartao` (string): Número do cartão de crédito

**Retorna:**

- `string`: Nome da bandeira ("Visa", "MasterCard", etc.)
- `null`: Se a bandeira não for reconhecida

**Exemplo:**

```javascript
detectarBandeiraCartao("4532015112830366"); // "Visa"
detectarBandeiraCartao("invalid"); // null
```

## 🔧 Funcionalidades

### Limpeza Automática

```javascript
// Todos estes formatos funcionam:
detectarBandeiraCartao("4532015112830366"); // Sem formatação
detectarBandeiraCartao("4532 0151 1283 0366"); // Com espaços
detectarBandeiraCartao("4532-0151-1283-0366"); // Com traços
```

### Validação de Entrada

```javascript
detectarBandeiraCartao(""); // null (vazio)
detectarBandeiraCartao(null); // null
detectarBandeiraCartao("123abc"); // null (contém letras)
```

## 🏗️ Estrutura do Projeto

```
card-validator/
├── src/
│   └── index.js          # Função principal
├── README.md             # Este arquivo
└── .gitignore           # Arquivos ignorados pelo Git
```

## 🤝 Contribuindo

1. **Fork** o projeto
2. **Clone** seu fork
3. **Crie** uma branch para sua feature
4. **Commit** suas mudanças
5. **Push** para a branch
6. **Abra** um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## ✨ Créditos

Desenvolvido com ❤️ para detectar bandeiras de cartão de forma simples e eficaz.
