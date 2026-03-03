const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite sua primeira nota: ', (nota1) => {
    rl.question('Digite sua segunda nota: ', (nota2) => {
        rl.question('Digite sua terceira nota: ', (nota3) => {

            let n1 = Number(nota1);
            let n2 = Number(nota2);
            let n3 = Number(nota3);

            let media = (n1*2 + n2*3 + n3*5)/10;

            console.log('A média aritmética: '+ media);
            rl.close();
        });
    });
});