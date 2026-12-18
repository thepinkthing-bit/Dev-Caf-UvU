console.log("Dev Café");
console.log("Bem-vindo ao Dev Café! Sua pausa para café e tecnologia :D");
console.log("Horário de funcionamento: Segunda a Sábado, das 8h às 20h");

// Preços e quantidades
const precoEspresso = 6.00;
const quantidadeEspresso = 2;

const precoCappuccino = 12.00;
const quantidadeCappuccino = 3;

// Subtotais
const subtotalEspresso = precoEspresso * quantidadeEspresso;         // 12
const subtotalCappuccino = precoCappuccino * quantidadeCappuccino;   // 36

// Total do pedido
const totalPedido = subtotalEspresso + subtotalCappuccino;           // 48

// Mensagem com template literals
console.log(`Pedido do cliente:
- Espresso: ${quantidadeEspresso} x R$ ${precoEspresso.toFixed(2)} = R$ ${subtotalEspresso.toFixed(2)}
- Cappuccino: ${quantidadeCappuccino} x R$ ${precoCappuccino.toFixed(2)} = R$ ${subtotalCappuccino.toFixed(2)}
Total do pedido: R$ ${totalPedido.toFixed(2)}`);

const botao = document.getElementById("btn-boas-vindas");
const mensagem = document.getElementById("mensagem-boas-vindas");

botao.addEventListener("click", function () {
  mensagem.textContent = "Bem-vindo ao Dev Café! Sua pausa para café e tecnologia :D";
});

const textoPromocao = document.getElementById("texto-promocao");
const btnRevelar = document.getElementById("btn-revelar");
const btnRestaurar = document.getElementById("btn-restaurar");

const mensagemOriginal = textoPromocao.textContent;

btnRevelar.addEventListener("click", function () {
  const hoje = new Date().getDay();   // dia real, sem número fixo
  textoPromocao.textContent = promocoes[hoje];
});

const promocoes = [
  "Domingo: Brownie + Café por R$ 10,00! 🍫",                     // 0
  "Segunda: Python Capuccino com 20% de desconto! 🐍",             // 1
  "Terça: Pão de queijo em dobro, leve 2 e pague 1! 🧀",           // 2
  "Quarta: Combo Croissant + Java Script quente por R$ 20,00! ☕", // 3
  "Quinta: Torta salgada com C puro de brinde! 🥧",                // 4
  "Sexta: Bolo de chocolate com 15% de desconto! 🍰",              // 5
  "Sábado: Cookie grátis na compra de qualquer bebida! 🍪"         // 6
];

btnRestaurar.addEventListener("click", function () {
  textoPromocao.textContent = mensagemOriginal;
});

const dias = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
console.log(`Hoje é ${dias[new Date().getDay()]}`);

const botoesDetalhes = document.querySelectorAll(".btn-detalhes");

botoesDetalhes.forEach(function (botao) {
  botao.addEventListener("click", function () {
    // o parágrafo de detalhes é o próximo irmão do botão, dentro do mesmo <li>
    const detalhes = botao.nextElementSibling;

    detalhes.classList.toggle("oculto");

    if (detalhes.classList.contains("oculto")) {
      botao.textContent = "Ver detalhes";
    } else {
      botao.textContent = "Ocultar detalhes";
    }
  });
});