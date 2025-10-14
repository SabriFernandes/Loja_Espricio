const { clienteModel } = require("../models/clienteModel");

const clienteController = {
    //listar todos os clientes 
    //get / clientes 

    listarClientes: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarTodosClientes();

            res.status(200).json(clientes);

        } catch (error) {
            console.error(`Não foi encontrado`, error);
            res.status(500).json({ message: "Erro ao buscar o nome:", error });
        }

    },

    criarCliente: async (req, res) => {
        try {
            const { nomeCliente, cpfCliente } = req.body; //Solicita os dados. 

            if (nomeCliente == undefined || cpfCliente == undefined) {
                return res.status(400).json({ erro: `Campus obrigatório não prenchido` });
            }
            //Para que seja filtrado os cpf, sem aparecer novamente.
            const clientes = await clienteModel.buscarCPF(cpfCliente);
            if(clientes.length>0){
                return res.status(409).json({erro:'CPF já cadastrado'});
            }

            await clienteModel.inserirCliente(nomeCliente, cpfCliente);
            res.status(201).json({ message: `Cliente cadastrado com sucesso` });

        } catch (error) {
            console.error(`Erro ao cadastrar cliente`, error);
            res.status(500).json({ erro: `Erro no servidor ao cadastrar cliente!` });
        }
    }
}

module.exports = {clienteController};