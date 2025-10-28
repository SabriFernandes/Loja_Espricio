//Rota

const express = require("express");
const router = express.Router(); 
const {produtoController} = require("../controllers/produtoController"); 

//GET /produtos -> Lista todos os produtos 
router.get("/produtos", produtoController.listarProdutos); //router ajuda no roteamento

//POST/produtos -> Cria um novo produto; 

router.post("/produtos", produtoController.criarProduto)

//PUT / produto/idProduto -> Atualizar um produto
router.put("/produtos/:idProduto", produtoController.atualizarProduto);

router.delete('/produtos/:idProduto', produtoController.deletarProduto)

module.exports = {produtoRoutes: router};
