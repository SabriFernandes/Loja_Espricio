const express = require("express");
const router = express.Router(); 
const {pedidoController} = require("../controllers/pedidoController"); 

router.get("/pedidos", pedidoController.listarPedidos); 
router.post("/pedidos",pedidoController.criarPedido); 

module.exports = {pedidoRoutes: router};

/**
 * 
 * @module pedidoRoutes
 * 
 * @description
 * 
 * -GET / pedidos -> Lista todos os pedidos do banco de dados. 
 * -POST / pedidos -> Cria em novo pedido e os seus itens com os dados eviados pelos clientes. 
 */



