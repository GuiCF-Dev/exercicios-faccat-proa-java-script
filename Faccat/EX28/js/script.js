let valor1 = parseInt(prompt("Digite o Valor 1"))
let valor2 = parseInt(prompt("Digite o Valor 2"))
let valor3 = parseInt(prompt("Digite o Valor 3"))

if (valor1 >= valor2 && valor1 >= valor3){
    window.alert("O maior valor é: " +valor1)
}else if (valor2 >= valor1 && valor2 >= valor3){
    window.alert("O maior valor é: " +valor2)
}else{
    window.alert("O maior valor é: " +valor3)
}