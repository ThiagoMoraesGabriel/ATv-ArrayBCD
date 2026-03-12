const express = require('express'); 
const app = express(); 

app.use(express.json()); 

let produtos = [ 
    { id: 1, name: 'Abacaxi', preco: 7.99, quantidade: 20, categoria: 'Frutas', local: 'Hortifruti'}, 
    { id: 2, name: 'Morango', preco: 10.00, quantidade: 100, categoria: 'Frutas', local: 'Hortifruti'}, 
    { id: 3, name: 'Maracuja', preco: 16.79, quantidade: 20, categoria: 'Frutas', local: 'Hortifruti'}, 
    { id: 4, name: 'Manga', preco: 8.90, quantidade: 40, categoria: 'Frutas', local: 'Hortifruti'}, 
    { id: 5, name: 'Uva', preco: 9.00, quantidade: 10, categoria: 'Frutas', local: 'Hortifruti'}
]; 

app.get('/produtos', (req, res) => { 
    res.json(produtos);
}); 

app.get('/produtos/:id', (req, res) => { 
    const produto = produtos.find(u => u.id === parseInt(req.params.id)); 
        if (!produto) return res.status(404).send('Produto não encontrado'); 
        res.json(produto); 
});

app.post('/produtos', (req, res) => { 
const newProduto = { id: produtos.length + 1, name: req.body.name};  
    produtos.push(newProduto);  
    res.status(201).json(newProduto);  
}); 

app.put('/produtos/:id', (req, res) => { 
    const produto = produtos.find(u => u.id === parseInt(req.params.id));  
    if (!produto) return res.status(404).send('Produto não encontrado');  
    produto.name = req.body.name; 
        res.json(produto);
});

app.delete('/produtos/:id', (req, res) => { 
    const produtoIndex = produtos.findIndex(u => u.id === parseInt(req.params.id));  
    if (produtoIndex === -1) return res.status(404).send('Produto não encontrado'); 
    const deletedProduto = produtos.splice(produtoIndex, 1);  
        res.json(deletedProduto[0]);  
}); 

app.listen(3000, () => { 
    console.log('Servidor rodando em http://localhost:3000/produtos'); 
});