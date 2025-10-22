let eleitores_municipio = parseInt(prompt("Quantos eleitores o Municipio teve?"))
let branco = parseInt(prompt("Quanto desses eleitores votaram Branco?"))
let nulo = parseInt(prompt("Quantos desses eleitores votaram Nulo?"))
let valido = parseInt(prompt("QUanto desses eleitores Tiveram um voto Valido?"))

let branco_porc = (branco / eleitores_municipio) * 100
let nulo_porc = (nulo / eleitores_municipio) * 100
let valido_porc = (valido / eleitores_municipio) * 100

window.alert("A porcentagem de votos branco é: " +branco)
window.alert("A porcentagem de votos nulo é: " +nulo)
window.alert("A porcentagem de votos valido é: " +valido)