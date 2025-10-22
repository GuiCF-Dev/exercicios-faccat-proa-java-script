let time1 = prompt("Qual é o nome do Time 1?")
let time1Goals = parseInt(prompt("Qual é a quantia de Gols do Time 1?"))

let time2 = prompt("Qual é o nome do Time 2?")
let time2Goals = parseInt(prompt("Qual é a quantia de Gols do Time2?"))

if (time1Goals > time2Goals){
    window.alert("O Time: " +time1 +" Ganhou com: " +time1Goals+ " Gols")
}else if(time2Goals > time1Goals){
    window.alert("O Time: " +time2 +" Ganhou com: " +time2Goals+ " Gols")
}else{
    window.alert("O Time: " +time1 +" Empatou com o time: " +time2)
}