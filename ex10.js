const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Informe o comprimento da caixa: ', (comprimento) => {
    rl.question('Informe a altura da caixa: ', (altura) => {
        rl.question('Informe a largura da caixa: ', (largura) => {
            
            let volume = comprimento*altura*largura;
            
            console.log('O volume da caixa é: ', volume);
            rl.close();

        });
    });
});