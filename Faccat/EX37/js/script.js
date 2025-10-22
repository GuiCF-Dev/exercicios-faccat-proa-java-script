const morango = 2.50
const morango50 = 2.20

const maca = 1.80
const maca5 = 1.80

let kilosMorango = parseFloat(prompt("Quantos Kg de Morangos você comprou?"))
let kilosMaca = parseFloat(prompt("Quantos Kg Maças você comprou?"))

let totalKilos = kilosMorango + kilosMaca

let precoFinal, precoInicial, desconto;

if (totalKilos > 8) {
    if (kilosMorango > 5 && kilosMaca > 5) {
        precoInicial = kilosMaca * maca
        desconto = kilosMaca * 0.10
        precoFinal = precoInicial - desconto
    } else {
        precoInicial = kilosMaca * maca5
        desconto = kilosMaca * 0.10
        precoFinal = precoInicial - desconto
    }
} else {
    if (kilosMorango > 5 && kilosMaca > 5) {
        precoInicial = kilosMaca * maca
        precoFinal = precoInicial - desconto
    } else {
        precoInicial = kilosMaca * maca5
        precoFinal = precoInicial - desconto
    }
}

window.alert("O valor final ficou: " +precoFinal)