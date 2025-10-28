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

    buscarUm: async (idProduto) => {
        try {
            const pool = await getConnection();//coletar uma conexão

            const querySQL = 'SELECT * FROM Produtos WHERE idProduto= @idProduto'; 

            const result = await pool.request ()
            .input('idProduto', sql.UniqueIdentifier, idProduto)
            .query(querySQL); 

            return result.recordset

        } catch (error) {
            console.error('Erro ao buscar produto:', error); 
            throw error;
            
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

    },

    atualizarProduto: async (idProduto, nomeProduto, precoProduto) => {
        try {
             const pool = await getConnection();
             const querySQL = `
             UPDATE Produtos
             SET nomeProduto = @nomeProduto,
                 precoProduto = @precoProduto
             WHERE idProduto = @idProduto
             `

        await pool.request()
        .input('idProduto', sql.UniqueIdentifier, idProduto)
        .input('nomeProduto', sql.VarChar(100), nomeProduto)
        .input('precoProduto', sql.Decimal(10,2), precoProduto)
            .query(querySQL); 

             //SET = setap
        } catch (error) {
            console.error('Erro ao atualizar produto', error); 
            throw error; 
        }
    },
    deletarProduto: async (idProduto) => {
        try {
            const pool = await getConnection(); 
            const querySQL = 'DELETE FROM Produtos WHERE idProduto = @idProduto';

            await pool.request()
            .input('idProduto', sql.UniqueIdentifier, idProduto)
            .query(querySQL);

        } catch (error) {
            console.error('Erro ao deletar o produto', error);
            throw  Error;
            
        }
    }

    }

module.exports = {produtoModel}