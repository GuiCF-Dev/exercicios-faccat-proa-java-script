let anoAtual = parseInt(prompt("Qual é o ano atual que você se encontra?"))
let anoIdade = parseInt(prompt("Qual ano que você nasceu?"))

let idade = anoAtual - anoIdade

if (idade >= 18){
    window.alert("Você pode Votar!")
} else {
    window.alert("Você não pode Votar!")
}