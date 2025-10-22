let valor1 = parseInt(prompt("Qual é o Primeiro Valor?"))
let valor2 = parseInt(prompt("Qual é o Segundo Valor?"))

if (valor1 == valor2){
    window.alert("ERRO! os 2 numeros tem o mesmo valor" )
}else if(valor1 < valor2){
    window.alert("A ordem Crescente é: " + valor1 + ", " + valor2)
}else{
    window.alert("A ordem Crescente é: " + valor2 + ", " + valor1)
}