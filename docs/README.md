## API Reference 

### Produtos 

#### GET /Produtos
-**Descrição**: Obtém uma lista de produtos 
-**Response**: Array de produtos 

#### POST/Produtos
-**Descrição**: Cria um novo produto 
-**Body**
```
{
    "nomeProduto": "produtoExemplo",
    "precoProduto": 0.00

}
```
-**Response**: O usúario foi cadastrado com sucesso; 
```
{
    "message": "Produto cadastrado com sucesso"
}
```