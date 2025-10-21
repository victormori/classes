class Produto {
    constructor(nome, preço, estoque) {
        this.nome = nome;
        this.preço = preço;
        this.estoque = estoque;
    }

    comprar(qtd) {
        if (qtd < this.estoque) {
            console.log(`Você comprou ${qtd} ${nome}`)
        }
    }
}