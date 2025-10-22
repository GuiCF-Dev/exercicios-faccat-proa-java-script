let sexo = toUpperCaseprompt(("Qual é o seu sexo? M para Masculino e F para Ferminino"))
let altura = parseFloat(prompt("Qual é sua altura?"))

if (sexo == "M"){
    let pesoIdeal = (72.7 * altura) - 58
    window.alert("O peso Ideal Masculino é: " +pesoIdeal)
} else if (sexo == "F"){
    let pesoIdeal = (62.1 * altura) - 44.7
    window.alert("O peso Ideal Ferminino é: " +pesoIdeal)
}