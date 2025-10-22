let tipoCombustivel = prompt("Digite A para Álcool e G para Gasolina!").toUpperCase();
let litros = parseInt(prompt("Quantos Litros você deseja Abastecer?"))

const alcool = 2.90
const gasolina = 3.30

let preco, desconto, precoFinal;

if (tipoCombustivel == "A"){
    if (litros <= 20){
        preco = alcool * litros
        desconto = preco * 0.03
        precoFinal = preco - desconto
    }else{
        preco = alcool * litros
        desconto = preco * 0.05
        precoFinal = preco - desconto
    }
}else if(tipoCombustivel =="G"){
    if (litros <= 20){
        preco = gasolina * litros
        desconto = preco * 0.03
        precoFinal = preco - desconto
    }else{
        preco = gasolina * litros
        desconto = preco * 0.05
        precoFinal = preco - desconto
    }
}else{
    precoFinal = "ERRO: Tipo de Combustível Inválido";
}

window.alert("Seu preço final a pagar é: R$ " + precoFinal);