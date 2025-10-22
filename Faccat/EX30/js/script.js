let valor1 = parseInt(prompt("Digite o primeiro valor:"))
let valor2 = parseInt(prompt("Digite o segundo valor:"))
let valor3 = parseInt(prompt("Digite o terceiro valor:"))

if (valor1 < valor2 && valor1 < valor3){
    if (valor2 < valor3){
        window.alert("Ordem Crescente: " + valor1 + ", " + valor2 + ", " + valor3);
    }else{
         window.alert("Ordem Crescente: " + valor1 + ", " + valor3 + ", " + valor2);
    }
}else if (valor2 < valor1 && valor2 < valor3){
    if (valor1 < valor3){
        window.alert("Ordem Crescente: " + valor2 + ", " + valor1 + ", " + valor3);
    }else{
        window.alert("Ordem Crescente: " + valor2 + ", " + valor3 + ", " + valor1);
    }
}else if(valor3 < valor1 && valor3 < valor2){
    if (valor1 < valor2){
        window.alert("Ordem Crescente: " + valor3 + ", " + valor1 + ", " + valor2);
    }else{
        window.alert("Ordem Crescente: " + valor3 + ", " + valor2 + ", " + valor1);
    }
}else{
    window.alert("VALORES IGUAIS")
}