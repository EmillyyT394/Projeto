// calculadora.js

// Importa o prompt-sync para ler entradas do usuário
const prompt = require('prompt-sync')();

// Lê os números e a operação
let numero1 = Number(prompt("Digite o primeiro número: "));
let numero2 = Number(prompt("Digite o segundo número: "));
let operador = prompt("Digite a operação (+, -, *, /): ");

// Variável para armazenar o resultado
let resultado;

// Estrutura de decisão
if (operador === "+") {
    resultado = numero1 + numero2;
} else if (operador === "-") {
    resultado = numero1 - numero2;
} else if (operador === "*") {
    resultado = numero1 * numero2;
} else if (operador === "/") {
    if (numero2 !== 0) {
        resultado = numero1 / numero2;
    } else {
        resultado = "Erro: divisão por zero!";
    }
} else {
    resultado = "Operador inválido!";
}

// Exibe o resultado
console.log(`Resultado: ${resultado}`);
