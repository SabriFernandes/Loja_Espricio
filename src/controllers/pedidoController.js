const {pedidoModel} = require("../models/pedidoModel");
const {clienteModel} = require("../models/clienteModel");
const {produtoModel} = require("../models/produtoModel")

const pedidoController = {
    //Sempre que começa com a {chave} é um objeto Java Script
    /**
     * Controlador que lista todos os pedidos do banco de dados. 
     * 
     * @async
     * @function listarPedidos
     * @param {Object} req - Objeto da requisição (recebido do cliente HTTP)
     * @param {Object} res - Objeto de resposta (enviado ao cliente HTTP)
     * @returns {Promise<vold>} Retorna uma resposta JSON com a lista de produtos. 
     * @throws Mostra no console e retorna erro 500 se ocorrer falha ao buscar os pedidos. 
     */
    listarPedidos: async (req, res) => {
        try {
            const pedidos = await pedidoModel.buscarTodos();

            res.status(200).json(pedidos);

        } catch (error) {
            console.error("Erro ao listar pedidos:", error)
            //res.status(500).json({})=> Um objeto java script, todas as vezes que tem chave;
            res.status(500).json({erro:"Erro interno do servidor ao listar pedidos!"});
        }
    }, 

    criarPedido: async (req, res) => {
        try {
            
            //const(idCliente, dataPedido, statusPagamento, {itens}) = req.body;
       
            const { idCliente, dataPedido, statusPagamento, itens} = req.body;

            if (idCliente == undefined || dataPedido == undefined || statusPagamento == undefined || itens.length < 1) {
                return res.status(400).json({erro: "Campos obrigatorio não preenchido"});
            }

            if (idCliente.length !=36) {
                return res.status(400).json({erro:"Id do Cliente inválido"});
            }
            const cliente = await clienteModel.buscarUm(idCliente); 

            if (!cliente || cliente.length !=1) {
                return res.satus(404).json({erro: "Cliente não encontrado"});
            }
        

            for (const item of itens){
                const {idProduto, qtdItem} = item;

                if (idProduto == undefined || qtdItem == undefined) {
                    return res.status(400).json({erro: "Campo obrigatório não preenchidos"});
                }
                if (idProduto.length !=36) {
                    return res.status(400).json({erro:"Id do produto inválido"});
                }

                const produto = await produtoModel.buscarUm(idProduto);
                if (!produto || produto.length !=1) {
                    return res.status(404).json({erro:"Produto não encontrado"});
                }
            }

            await pedidoModel.inserirPedido(idCliente, dataPedido, statusPagamento, {itens}); 
            res.status(201).json({message: "Pedido cadastrado com sucesso"})

        } catch (error) {
            console.error("Erro ao cadastrar pedido", error);
            res.status(500).json({erro: "Erro interno no servidor ao cadastrar pedido!"})
        }
    
    }


}

module.exports = {pedidoController};