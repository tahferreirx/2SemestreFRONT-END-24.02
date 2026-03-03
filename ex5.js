const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe a base do triângulo: ', (base) => {
    rl.question('Informe a altura do triângulo: ', (altura) => {

        let area = base*altura;

        console.log('A área do triângulo é: ', area);
        rl.close();

    });
});