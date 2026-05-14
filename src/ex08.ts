export {}

class FuncionarioEscola {
    protected readonly nome: string;
    protected readonly idade: number;
    protected salario: number;

    constructor(nome: string, idade: number, salario: number) {
        this.nome = nome
        this.idade = idade
        this.salario = salario
    }
}

class Professor extends FuncionarioEscola {
    private disciplina: string;

    constructor(nome: string, idade: number, salario: number, disciplina: string) {
        super(nome, idade, salario)
        this.disciplina = disciplina
    }

    darAula(): void {
        console.log(`${this.nome} está ministrando aula de ${this.disciplina}`)
    }

    exibirDados(): void {
        console.log(`Professor: ${this.nome}\nIdade: ${this.idade}\nDisciplina: ${this.disciplina}\nSalário: R$ ${this.salario}`)
    }
}

class Secretario extends FuncionarioEscola {
    private setor: string;

    constructor(nome: string, idade: number, salario: number, setor: string) {
        super(nome, idade, salario)
        this.setor = setor
    }

    organizarDocumentos(): void {
        console.log(`${this.nome} está organizando documentos do setor ${this.setor}`)
    }

    exibirDados(): void {
        console.log(`Secretário: ${this.nome}\nIdade: ${this.idade}\nSetor: ${this.setor}\nSalário: R$ ${this.salario}`)
    }
}

class Zelador extends FuncionarioEscola {
    private area: string;

    constructor(nome: string, idade: number, salario: number, area: string) {
        super(nome, idade, salario)
        this.area = area
    }

    limparAmbiente(): void {
        console.log(`${this.nome} está limpando a área ${this.area}`)
    }

    exibirDados(): void {
        console.log(`Zelador: ${this.nome}\nIdade: ${this.idade}\nÁrea: ${this.area}\nSalário: R$ ${this.salario}`)
    }
}

const professor = new Professor("Yan", 26, 5000, "TADS")
professor.darAula()
professor.exibirDados()

const secretario = new Secretario("Maria", 35, 2500, "Secretaria")
secretario.organizarDocumentos()
secretario.exibirDados()

const zelador = new Zelador("José", 45, 1800, "Banheiros")
zelador.limparAmbiente()
zelador.exibirDados()