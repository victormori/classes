class Cachorro {
    constructor(nome, raça) {
        this.nome = nome;
        this.raça = raça;
    }

    latir() {
        console.log(`Au au! Eu sou o ${this.nome}, da raça ${this.raça}.`);
    }
}

module.exports = Cachorro;