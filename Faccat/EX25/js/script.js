let numeroConta = 12345
let loginConta = parseInt(prompt(""))
let saldoInicial = parseFloat(prompt("Qual é o seu saldo Inicial?"))
let debito = parseFloat(prompt("Qual é o valor da compra no debito?"))
let credito = parseFloat(prompt("Quanto você tem de credito no cartão"))

if (loginConta == numeroConta){
    saldoAtual = saldoInicial - debito + credito
    if (saldoAtual >= 0){
        window.alert("Saldo Positivo!")
    }else{
        window.alert("Saldo Negativo!")
    }
}else{
    window.alert("Acesso Negado!")
}