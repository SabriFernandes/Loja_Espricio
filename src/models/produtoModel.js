const { sql, getConnection } = require("../config/db"); //.. para entrar em outra pasta para acessar db.

const produtoModel = {
    buscarTodos: async () => {
        try {
            const pool = await getConnection(); //Cria conexão com o BD

            let sql = 'SELECT * FROM Produtos';

            const result = await pool.request().query(sql);

            return result.recordset;

        } catch (error) {
            console.error('Erro ao buscar produtos', error);
            throw error;//Passa o erro para o controller tratar.
        }
    },

    inserirProduto: async (nomeProduto, precoProduto) => {
        try {
            const pool = await getConnection();

            let querySQL = 'INSERT INTO Produtos(nomeProduto, precoProduto) VALUES(@nomeProduto, @precoProduto)'; 

            await pool.request()
            .input('nomeProduto', sql.VarChar(100), nomeProduto)//reposição que sera pedido ao banco de dados. 
            //input=> adicionar o valor a requisição. 
            //sql.Varchar é o produto que ela ira amarzenar. (letras)
            .input ('precoProduto', sql.Decimal(10,2), precoProduto)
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

module.exports = {produtoModel}