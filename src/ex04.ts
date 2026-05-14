export {}

class Conta {
    private saldo: number;

    constructor(saldo: number) {
        this.saldo = saldo
    }
}

class ContaPremium extends Conta {
    exibirSaldo(): void {
        console.log(this.saldo)
    }
}

//O código funciona?
//R: Não.

//Por que private impede esse acesso?
//R: Por que atributos e métodos private só podem ser acessados pela classe que a declara.

//O que mudaria se o atributo fosse protected?
//R: Seria possível acessar a propriedade e o código funcionaria, pois pode ser acessado pela subclasse.