let idadeH1 = parseInt(prompt("Digite a idade do 1 Homem: "));
let idadeH2 = parseInt(prompt("Digite a idade do 2 Homem: "));

let idadeM1 = parseInt(prompt("Digite a idade da 1 Mulher: "));
let idadeM2 = parseInt(prompt("Digite a idade da 2 Mulher: "));

let resultado1;
let resultado2;

if (idadeH1 > idadeH2) { 
    if (idadeM1 > idadeM2) {
        resultado1 = idadeH1 + idadeM2;
        resultado2 = idadeH2 * idadeM1;
        
    } else {
        resultado1 = idadeH1 + idadeM1;
        resultado2 = idadeH2 * idadeM2; 
    }
} else {  
    if (idadeM1 > idadeM2) { 
        resultado1 = idadeH2 + idadeM2;
        resultado2 = idadeH1 * idadeM1;
        
    } else { 
        resultado1 = idadeH2 + idadeM1;
        resultado2 = idadeH1 * idadeM2;
    }
}

window.alert("Soma (Homem Velho + Mulher Nova): " + resultado1);
window.alert("Produto (Homem Novo x Mulher Velha): " + resultado2);