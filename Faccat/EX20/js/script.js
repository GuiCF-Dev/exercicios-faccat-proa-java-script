let valor1 = parseInt(prompt("Qual é o Primeiro Valor?"))
let valor2 = parseInt(prompt("Qual é o Segundo Valor?"))

if (valor1 == valor2){
    window.alert("ERRO! os 2 numeros tem o mesmo valor" )
}else if(valor1 < valor2){
    window.alert("A numero: " + valor2 + " é maior que o numero: " + valor1)
}else{
    window.alert("A nuemro: " + valor1 + " é maior que o numero: " + valor2)
}