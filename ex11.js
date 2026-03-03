const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe o consume em kWh: ', (c) => {
    rl.question('Informe o valor do kWh: ', (k) => {
    
    let consumo = Number(c);
    let valor = Number(k);

    let total = consumo*valor;

    console.log('O total é: ' , total);
    rl.close();
    });
});