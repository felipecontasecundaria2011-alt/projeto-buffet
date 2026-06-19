let prompt = require("prompt-sync")();

let convidados = Number(prompt("Numero de convidados: "));

let carne = convidados * 300 / 1000 * 1.06;
let refrigerante = (convidados * 3) + 9;
let doces = convidados;
let classificacao;

if (convidados < 50) {
    console.log("Numero insuficiente de convidados para contratar o buffet.");
} else {

    if (convidados <= 100) {
        classificacao = "Evento pequeno";
    } else if (convidados <= 200) {
        classificacao = "Evento medio";
    } else {
        classificacao = "Evento grande";
    }

    console.log("Carne: " + carne + " kg");
    console.log("Refrigerantes: " + refrigerante + " latas");
    console.log("Doces: " + doces);
    console.log("Classificacao: " + classificacao);
}