const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o primeiro valor: ', (v1) => { 
    rl.question('Digite o segundo valor: ', (v2) => {

        let valor1 = Number(v1);
        let valor2 = Number(v2);

        console.log("Soma: ", + (valor1 + valor2));
        console.log("Subtração: ", + (valor1 - valor2));
        console.log("Divisão: ", + (valor1 / valor2));
        console.log("Multiplicação: ", + (valor1 * valor2));
        rl.close();
    });
});