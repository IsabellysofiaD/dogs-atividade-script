//NOSSA API DE CACHORROS
//feita com Node,js + Express

//Agora as otos NÃO são mais baixadas automaticamente.
//Elas devem existir manualmente na pasta:

// datas/fotos/

//importar o framework express para criar o servidor
const express = require('express')
//importar o CORS para permitir requisições de outros dominios (ex: front-end)
const cors = require('cors')
//importa o modulo de arquivos do Node
const fs = require('fs')
//importar utilidades para trabalhar com caminhos de arquivos
const path = require('path')
//importar o arquivo JSON que contem as raças e fotos
const cachorros = require('./data/dogs.json')
//criar a aplicação express
const app = express()
//definir a porta onde o servidor irá rodar
const PORT = 3000
//habilitar o uso de cors na aplicação
app.use(cors())

//aqui estamos dizendo para o express:
//'tudo que estiver na pasta data/fotos pode ser acessado pela URL / fotos'
app.use(
    '/fotos', //rota pública
    express.static(
        path.join(__dirname , 'data/fotos')
        //caminho real da pasta no servidor
    )
);

//função auxiliar

//funçãoque recebe um array e retorna um item aleatório dele
function sortear(array){
    //gerar um número aleatório entre 0 e o tamanho do array
    const i = Math.floor(Math.random() * array.length)
    //Math.random() gerar um número aleatório entre 0 e 1
    //array.length pega o tamanho do array (5 itens)
    //Math.floor arredondar o número para baixo

    //retorna o item sorteado
    return array[i]
}

//rota 1 cachorro aleatório

//http://localhost:3000/api/cachorros/aleatorio

app.get('/api/cachorros/aleatorio', (req, res) => {
    //pegar todas as fotos de todas as raças
    // Object.values pega os valores do objeto
    // flat transforma tudo em um unico array
    const todasAsFotos = Object.values(cachorros).flat

    //sortear uma foto aleatória
    const item = sortear(todasAsFotos)
    //responder para o cliente em formato json
    res.json({
        //status da resposta
        status: 'sucess',
        //url da imagem que foi sorteada
        message: `http://localhost:${PORT}/fotos/${item}`
    });
});

//===========
//ROTA 2 - CACHORRO POR RAÇA
//======================
//http://localhost:3000/api/cachorros/husky

app.get("/api/cachorros/:raca", (req, res) => {
    const raca = req.params.raca.toLowerCase();

    if (!cachorros[raca]){
        res.status(404).json({
            status: "error",

            message:`Raça "${raca}" não encontrada`

        });
        //encerra  a execuçao da rota
        return;

    }

    //sortear  uma foto da raça solicitada
    const item = sortear (cachorros[raca]);
    res.json({
        //status de sucesso
        status: "sucess",

        message:`http://localhost:${PORT}/fotos/${item}`
    });

});



app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
  console.log(`Coloque as fotos manualmente em: data/fotos/`)

})



