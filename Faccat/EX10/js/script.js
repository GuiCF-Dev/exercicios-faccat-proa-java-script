const distribuidor = 0.28;
const impostos = 0.45;

let custoFabrica = parseFloat(prompt("Qual é o custo do Veiculo de Fabrica?"))

let custoDistribuidor = custoFabrica * distribuidor
let valorImpostos = custoFabrica * impostos

let custoFinal = custoFabrica + custoDistribuidor + valorImpostos

window.alert("O Preço do custo final com os impostos é: " + custoFinal.toFixed(2))