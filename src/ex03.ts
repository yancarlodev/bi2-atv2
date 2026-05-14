export {}

class Funcionario {
    protected readonly nome: string;
    protected readonly salario: number;

    constructor(nome: string, salario: number) {
        this.nome = nome
        this.salario = salario
    }
}

class Gerente extends Funcionario {
    constructor(nome: string, salario: number) {
        super(nome, salario)
    }

    exibirDadosGerente(): void {
        console.log(`Nome: ${this.nome}\nSalário: ${this.salario}`)
    }
}

const gerente = new Gerente("Yan", 10000)
gerente.exibirDadosGerente()