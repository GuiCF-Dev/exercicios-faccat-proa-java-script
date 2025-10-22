let avaliacao1 = parseFloat(prompt("Qual foi a sua primera nota na Avaliação?"))
let avaliacao2 = parseFloat(prompt("Qual foi a sua segunta nota na Avaliação?"))

let mediaFinal = (avaliacao1 + avaliacao2) / 2

if (mediaFinal >= 6){
    window.alert("Aluno Aprovado com nota na media: " +mediaFinal)
} else {
    window.alert("Aluno Reprovado com nota na media: " +mediaFinal)
}