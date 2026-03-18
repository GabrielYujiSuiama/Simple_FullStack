require('dotenv').config();  // carrega o .env
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

// passa a conexão via adapter
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const app = express();

// JSON
app.use(express.json());

// CORS
app.use((req, res, next)=> {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// test
app.get('/test',(req, res)=>{
    res.status(200).json({ message: 'API is working' });
});

// get all
app.get('/users', async (req, res)=>{
    try{
        const users = await prisma.user.findMany();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// get by id
app.get('/users/:id', async (req, res)=>{
    try{
        const user = await prisma.user.findUnique({
            where: { id: Number(req.params.id) }
        });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// create
app.post('/users', async (req, res) => {
    try {
        const user = await prisma.user.create({
            data: {
                name: req.body.name,
                email: req.body.email
            }
        });
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// update
app.put('/users/:id', async (req, res) => {
    try {
        const user = await prisma.user.update({
            where: { id: Number(req.params.id) },
            data: {
                name: req.body.name,
                email: req.body.email
            }
        });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// delete
app.delete('/users/:id', async (req, res) => {
    try {
        const user = await prisma.user.delete({
            where: { id: Number(req.params.id) }
        });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message : error.message });
    }
});

// start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Server running on PORT ${PORT}`));