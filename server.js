import express from 'express'

import pkg from '@prisma/client';
const{ PrismaClient } = pkg;
const prisma = new PrismaClient();
const app = express();



app.use(express.json()); //receber os dados em formato json

// // rotas

app.put('/cadastro/:id', async (req,res) =>{

    //console.log(req.params.id)
    await prisma.usuario.update({
        where:{
            id: req.params.id
        },
        data:{
            nome: req.body.nome,
            email: req.body.email,
            idade: req.body.idade
        }
    })


    res.status(201).json({"message": "Cliente Atualizado"})
}) 

app.delete('/cadastro/:id', async (req,res) =>{

    //console.log(req.params.id)
    await prisma.usuario.delete({
        where:{
            id: req.params.id
        }
    })


    res.status(201).json({"message": "Cliente removido"})
}) 



app.get('/cadastro', async (req,res) =>{
    const usuarios_db = await prisma.usuario.findMany(); 
    
    res.status(200).json(usuarios_db)
   })


app.post('/cadastro', async (req, res) =>{

    await prisma.usuario.create({
        data: {
            nome: req.body.nome,
            email: req.body.email,
            idade: req.body.idade
        }
    })
    res.status(201).json(req.body)
})


// porta local do servidor
    app.listen(3000, () => 
    {console.log('servidor rodando na porta 3000')
})


