const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe um valor em dólar ($): ', (d) => {
    rl.question('Qual o valor da cotação do dólar: ', (c) => {

        let dolar = Number(d);
        let cotacao = Number(c);

        let valorFinal = dolar*cotacao;

        console.log('O valor convertido é: ', valorFinal);
        rl.close();
    })
});