let nota1 = parseFloat(prompt("Qual é sua a Nota 1?"));
let nota2 = parseFloat(prompt("Qual é sua a Nota 2?"));
let nota3 = parseFloat(prompt("Qual é sua a Nota 3?"));

let mediaFinal = (nota1 * 2 + nota2 * 3 + nota3 * 5) / 10;

window.alert("Sua Media Final é: " +mediaFinal.toFixed(2))