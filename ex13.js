const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const dolar = 5.27;

rl.question('Informe o valor em reais (R$): ', (r) => {
     
    let real = Number(r);
    let valorFinal = real / dolar;

    console.log('O valor convertido é: ', valorFinal);
    rl.close();

});