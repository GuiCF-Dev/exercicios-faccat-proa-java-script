let n1 = parseFloat(prompt("Digite a Nota 1 (N1):"));
let n2 = parseFloat(prompt("Digite a Nota 2 (N2):"));
let n3 = parseFloat(prompt("Digite a Nota 3 (N3):"));
let mediaExercicios = parseFloat(prompt("Digite a Média dos Exercícios:"));

let mediaAproveitamento, conceito;

mediaAproveitamento = (n1 + (n2 * 2) + (n3 * 3) + mediaExercicios) / 7;

if (mediaAproveitamento >= 9.0) {
    conceito = "A";
} else if (mediaAproveitamento >= 7.5) {
    conceito = "B";
} else if (mediaAproveitamento >= 6.0) {
    conceito = "C";
} else {
    conceito = "D";
}

window.alert("Média de Aproveitamento: " + mediaAproveitamento.toFixed(2));
window.alert("Conceito Final: " + conceito);