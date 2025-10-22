let horasTrabalhadas = parseFloat(prompt("Quantas horas você trabalhou no mes?"))
let salarioPorHora = parseFloat(prompt("O Quanto você recebe por Hora Trabalhada?"))
const horasMeses = 160;
const salarioExtra = 1.5;


if (horasTrabalhadas > horasMeses){
    let horasExtra = horasTrabalhadas - horasMeses
    let valorExtraTotal = horasExtra * salarioPorHora * salarioExtra;
    salarioFinal = (horasMeses * salarioPorHora) + valorExtraTotal;
}else{
    salarioFinal = horasTrabalhadas * salarioPorHora
}
window.alert("O Salário Total do Funcionário é: R$ " + salarioFinal.toFixed(2));