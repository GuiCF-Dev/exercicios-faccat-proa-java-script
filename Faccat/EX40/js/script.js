let nomeProduto = prompt("Qual é o nome do produto?")
let produtoPreco = parseFloat(prompt("Qual é o preço do Produto"))
let qtdProduto = parseInt(prompt("Qual é a quantia do produto?"))

let preco, precoFinal, desconto;

if (qtdProduto <= 5){
    preco = qtdProduto * produtoPreco
    desconto = preco * 0.02
    precoFinal = preco - desconto
}else if (qtdProduto >5 && qtdProduto <=10){
    preco = qtdProduto * produtoPreco
    desconto = preco * 0.03
    precoFinal = preco - desconto
}else{
    preco = qtdProduto * produtoPreco
    desconto = preco * 0.05
    precoFinal = preco - desconto
}

window.alert("O preço final Ficou: " +precoFinal)