const { sql, getConnection } = require("../config/db"); //.. para entrar em outra pasta para acessar db.

const clienteModel = {
    buscarTodosClientes: async () => {
        try {
            const pool = await getConnection(); //Cria conexão com o BD

            let sql = 'SELECT * FROM Clientes';//SQL ou SQLQUERY não mudam; 

            const result = await pool.request().query(sql);

            return result.recordset;

        } catch (error) {
            console.error('Erro ao buscar o cliente', error);
            throw error;//Passa o erro para o controller tratar.
            //throw = Reverbera(captura) o erro.
        }
    },

    buscarCPF: async (cpfCliente) => {
        try{
             const pool = await getConnection(); 

        let querySQL = "SELECT * FROM clientes WHERE cpfCliente = @cpfCliente"

        const result = await pool.request()
        .input('cpfCliente', sql.Char(14), cpfCliente)
        .query(querySQL);
        
        return result.recordset; 

        } catch (error){
            console.error('Error ao buscar o CPF do cliente',error);
            throw  error;
            
        }
       
    },
    buscarUm: async() => {
        try {
            const pool = await getConnection(); 

            let sql = 'SELECT * FROM clientes ';

            const result = await pool .request().query(sql); 

            return result.recordset
        } catch (error) {
            console.error('erro ao buscar produtos', error); 
            throw error;
        }
    },
   
    inserirCliente: async ( nomeCliente, cpfCliente) => {
        try {
            const pool = await getConnection();

            let querySQL = 'INSERT INTO Clientes(nomeCliente, cpfCliente) VALUES( @nomeCliente, @cpfCliente)'; 

            await pool.request()
            .input('nomeCliente', sql.VarChar(100), nomeCliente)//reposição que sera pedido ao banco de dados. 
            //input=> adicionar o valor a requisição. 
            //sql.Varchar é o clientes que ela ira amarzenar. (letras)
            .input ('cpfCliente', sql.Char(14), cpfCliente)
            //sql.Decimal para valores. 
            .query(querySQL)


        } catch (error) {
             console.error('Erro ao inserir clientes:', error);
             throw error; // O controlador controla o erro.
        }

    },
    
}

//async function teste() {
    //const cliente = await clienteModel.buscarTodosCliente();
    //console.log(cliente);
//}

//teste(); 

module.exports = {clienteModel}