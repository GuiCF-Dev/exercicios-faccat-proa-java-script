let salarioFixo = parseFloat(prompt("Qual é o valor seu Salario Fixo?"));
let carrosVendido = parseInt(prompt("Quantos carros você vendeu?"));
const percentualVendas = 0.05;
let comissaoporCarro = parseFloat(prompt("Qual é o valor de comissão que você recebe por caro?"));
let valorTotalVendas = parseFloat(prompt("Qual pe o valor total de vendas que você fez?"));

let ComissaoCarro = carrosVendido * comissaoporCarro
let comissaoVendas = valorTotalVendas * percentualVendas;

let salarioFinal = salarioFixo + comissaoCarro + comissaoVendas;

window.alert("O seu Salario final de vendas é: " +salarioFinal.toFixed(2))