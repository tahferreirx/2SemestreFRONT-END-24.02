const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite uma temperaturta em graus Celsius: ', (resposta) => {
    
    let fahrenheit = (resposta*9/5)+32;

    console.log('A conversão em fahrenheit é: ', fahrenheit);
    rl.close();
});