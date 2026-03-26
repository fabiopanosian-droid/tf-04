// tf-04.js
// Trabalho Aula 04 - Funções em JavaScript

console.log("=== Aula 04 - Funções em JavaScript ===\n");

// 1) Uso básico de funções
console.log("1) Uso básico de funções");

function saudacao(nome) {
    return `Olá, ${nome}!`;
}

console.log(saudacao("Fábio"));
console.log("");

// 2) Função como valor em constante
console.log("2) Função como valor em constante");

const soma = function(a, b) {
    return a + b;
};

console.log(`Soma de 5 + 3 = ${soma(5, 3)}`);
console.log("");

// 3) Função em objeto como método
console.log("3) Função em objeto como método");

const pessoa = {
    nome: "Fábio",
    apresentar: function() {
        return `Meu nome é ${this.nome}`;
    }
};

console.log(pessoa.apresentar());
console.log("");

// 4) Exemplo de callback
console.log("4) Exemplo de callback");

function executarOperacao(numero1, numero2, operacao) {
    return operacao(numero1, numero2);
}

const multiplicar = function(a, b) {
    return a * b;
};

console.log(`Multiplicação de 4 x 6 = ${executarOperacao(4, 6, multiplicar)}`);
console.log("");

// Final
console.log("=== Fim da demonstração ===");
