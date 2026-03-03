const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe seu salário base: ', (salariobase) => {

    let bonus = salariobase * 0.10;
    let salarioFinal = Number(salariobase) + Number(bonus);

    console.log('O salário com o bônus é: ', salarioFinal);
    rl.close();
});