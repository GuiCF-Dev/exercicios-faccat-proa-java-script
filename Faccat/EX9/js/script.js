let salario = parseFloat(prompt("O Quanto você recebe de Salario?: "))
let porcentual = parseFloat(prompt("Qual é o porcentual de reajuste?"))

let desconto = salario * (porcentual/100)
let novo_salario = salario + desconto

window.alert("Seu novo salario é" +novo_salario)