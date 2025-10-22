let salario = parseFloat(prompt("Qual é o valor do seu Salario?"))
let valorVendas = parseInt(prompt("Quantal o valor de vendas?"))

const limite = 1500
const perc1 = 0.03
const perc2 = 0.05

if (valorVendas <= limite){
    comissao = valorVendas * perc1
    salarioFinal = salario + comissao
} else {
    let comissao1 = limite * perc1
    let vendasExcedentes = valorVendas -limite
    let comissao2 = vendasExcedentes * perc2
    salarioFinal = salario + comissao1 + comissao2
}

window.alert("Seu salario final com comissao é: " +salarioFinal)