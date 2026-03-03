const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite sua primeira nota: ', (n1) => {
    rl.question('Digite sua segunda nota: ', (n2) => {
        rl.question('Digite sua terceira nota: ', (n3) => {

            let nota1 = Number(n1);
            let nota2 = Number(n2);
            let nota3 = Number(n3);

            let media = (nota1 + nota2 + nota3)/3;

            console.log('A média aritmética: '+ media);
            rl.close();
        });
    });
});