const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe o raio de um círculo: ', (raio) => {
    
    let perimetro = 2*3.1415*raio;

    console.log('O perímetro do círculo é: ' , perimetro);
    rl.close();
});