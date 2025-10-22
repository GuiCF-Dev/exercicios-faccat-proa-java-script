let qtdAtual = parseInt(prompt("Qual é a quantidade de estoque atual?"))
let qtdMaxima = parseInt(prompt("Qual é a quantidade maxima de estoque?"))
let qtdMinima = parseInt(prompt("Qual pe a quantidade minima de estoque?"))

let qtdMedia=(qtdMaxima+qtdMinima)/2

if (qtdAtual >= qtdMedia){
    window.alert("Não efetuar compra")
}else{
    window.alert("Efetuar compra")
}