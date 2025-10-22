let idade = parseInt(prompt("Qual é a sua Idade?"))
let mesIdade = parseInt(prompt("Qual é o mês que você nasceu? OBS: Apenas numeros."))
let ano = 365
let mes = 30

let diaIdade = mes * mesIdade
let anoIdade = ano * idade

let resultado = diaIdade + anoIdade

alert(resultado)