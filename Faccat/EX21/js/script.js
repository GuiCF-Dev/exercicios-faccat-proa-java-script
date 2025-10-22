let horasInicio = parseInt(prompt("Que horas que Iniciou o Jogo?"))
let horasFinal = parseInt(prompt("Que horas que Acabou o Jogo?"))

if (horasFinal > horasInicio) {
    let duracao = horasFinal - horasInicio;
    window.alert("A duração da partida é: " +duracao)
}else{
    let duracao = (24 - horasInicio) + horasFinal;
    window.alert("A duração da partida é: " +duracao)
}