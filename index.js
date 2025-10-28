const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'formulario.html'));
});

app.post('/calcular', (req, res) => {
    const nome = req.body.nome;
    const nota1 = parseFloat(req.body.nota1);
    const nota2 = parseFloat(req.body.nota2);
    const media = (nota1 + nota2) / 2;
    let situacao = '';
    if (media >= 6) {
        situacao = 'Aprovado';
    } 
    else if (media < 2) {
        situacao = 'Reprovado';
    } 
    else { 
        situacao = 'Exame Final';
    }

    const htmlResultado = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Resultado da Média</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .resultado { border: 1px solid #ccc; padding: 15px; border-radius: 5px; max-width: 400px; }
                .aprovado { color: green; font-weight: bold; }
                .reprovado { color: red; font-weight: bold; }
                .exame { color: orange; font-weight: bold; }
            </style>
        </head>
        <body>
            <h1>Resultado da Média do Aluno</h1>
            <div class="resultado">
                <p><strong>Nome do Aluno:</strong> ${nome}</p>
                <p><strong>Nota 1:</strong> ${nota1.toFixed(2)}</p>
                <p><strong>Nota 2:</strong> ${nota2.toFixed(2)}</p>
                <hr>
                <p><strong>Média Final:</strong> ${media.toFixed(2)}</p>
                <p><strong>Situação:</strong> <span class="${situacao.toLowerCase().replace(' ', '')}">${situacao}</span></p>
            </div>
            <br>
            <a href="/">Calcular Novamente</a>
        </body>
        </html>
    `;

    res.send(htmlResultado);
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});