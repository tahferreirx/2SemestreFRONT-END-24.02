const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe o valor do produto: ', (produto) => {
    rl.question('Informe o valor do desconto em %: ', (desc) => {

            let preco = Number(produto);
            let desconto = Number(desc);

            let valorDesconto = preco * (desconto/100);
            let valorFinal = preco - valorDesconto;

            console.log('O valor final do produto é: ', valorFinal);
            rl.close();
    });
});