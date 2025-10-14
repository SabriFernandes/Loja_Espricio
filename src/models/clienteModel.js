const { sql, getConnection } = require("../config/db"); //.. para entrar em outra pasta para acessar db.

const clienteModel = {
    buscarTodos: async () => {
        try {
            const pool = await getConnection(); //Cria conexão com o BD

            let sql = 'SELECT * FROM clientes';

            const result = await pool.request().query(sql);

            return result.recordset;

        } catch (error) {
            console.error('Erro ao buscar o cliente', error);
            throw error;//Passa o erro para o controller tratar.
        }
    },

    inserirCliente: async ( nomeCliente, cpfCliente) => {
        try {
            const pool = await getConnection();

            let querySQL = 'INSERT INTO Clientes(nomeCliente, cpfCliente) VALUES( @nomeCliente, @cpfCliente)'; 

            await pool.request()
            .input('nomeCliente', sql.VarChar(100), nomeCliente)//reposição que sera pedido ao banco de dados. 
            //input=> adicionar o valor a requisição. 
            //sql.Varchar é o produto que ela ira amarzenar. (letras)
            .input ('cpfCliente', sql.Char(14), cpfCliente)
            //sql.Decimal para valores. 
            .query(querySQL)


        } catch (error) {
             console.error('Erro ao inserir produtos', error);
             throw error; // O controlador controla o erro.
        }

    }
}

//async function teste() {
    //const produtos = await produtoModel.buscarTodos();
    //console.log(produtos);
//}

//teste(); 

module.exports = {clienteModel}