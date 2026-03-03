const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe um peso em kg: ', (peso) => {
    rl.question('Informe uma altura em metros: ', (altura) => {

        let imc = peso / (altura*altura);

        console.log('O IMC é: ', imc);
        rl.close();
    });
});