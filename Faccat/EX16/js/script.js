let quantiaMaca = parseInt(prompt("Quantas maças Você comprou?"))

if (quantiaMaca >= 12) {
    let precoMaca = quantiaMaca * 1
    window.alert("O perço final é: " +precoMaca)
} else {
    let precoMaca = quantiaMaca * 1.3
    window.alert("O perço final é: " +precoMaca)
}