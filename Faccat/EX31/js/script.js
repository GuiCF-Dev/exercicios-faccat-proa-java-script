let A = parseInt(prompt("Digite o Valor do Numero A"))
let B = parseInt(prompt("Digite o Valor do Numero B"))
let C = parseInt(prompt("Digite o Valor do Numero C"))

if (A < B + C && B < A + C && C < A + B){
    window.alert("Os Valors Formaram um Trinagulo")
}else{
    window.alert("Os Valores Não Formaram um Triangulo")
}