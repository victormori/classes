class CalculadoraSimples {
    constructor(a, b) {
        this.a = a;
        this.b = b;
    }

    somar() {
        console.log(`A soma dos dois números é ${this.a + this.b}`);
    }

    subtrair() {
        console.log(`A diferença dos dois números é ${this.a - this.b}`);
    }

    multiplicar() {
        console.log(`O produto dos dois é ${this.a * this.b}`);
    }

    dividir() {
        console.log(`A divisão dos dois números é ${this.a / this.b}`);
    }
}

const adiçao = new CalculadoraSimples(10, 10);
adiçao.somar();

const subtraçao = new CalculadoraSimples(20, 10);
subtraçao.subtrair();

const multiplicaçao = new CalculadoraSimples(70, 4);
multiplicaçao.multiplicar();

const divisao = new CalculadoraSimples(50, 2);
divisao.dividir();
   


