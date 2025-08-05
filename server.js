import express from 'express';
const app = express();

app.use(express.json()); //receber os dados em formato json

const usuarios = []

// rotas
app.get('/cadastro', (req,res) => {
    //res.send('GET FUNCIOUNOU!!')
    res.status(200).json(usuarios)
})
app.post('/cadastro', (req,res) => {
    //console.log(req.body)
    usuarios.push(req.body)
    //res.status(201).send('POST FUNCIONOU!!')
    res.status(201).json[req.body]
})


// porta local do servidor
app.listen(3000, () => 
    {console.log('servidor rodando na porta 3000')
    })