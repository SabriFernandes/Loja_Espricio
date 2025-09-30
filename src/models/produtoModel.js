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
    }
}

//async function teste() {
    //const produtos = await produtoModel.buscarTodos();
    //console.log(produtos);
//}

//teste(); 

module.exports = {produtoModel}