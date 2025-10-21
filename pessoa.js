class Pessoa {
    constructor(nome, idade) {
        // Inicializa coisas e defini atributos 
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`)
    } 

    
}

module.exports = Pessoa;