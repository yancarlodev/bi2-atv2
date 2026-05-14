export {}

class Pessoa {
    protected readonly nome: string;
    protected readonly idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome
        this.idade = idade
    }

    apresentar(): void {
        console.log(`Olá meu nome é ${this.nome}, e tenho ${this.idade} anos`)
    }
}

class Aluno extends Pessoa {
    private readonly matricula: string;
    private curso: string;

    constructor(nome: string, idade: number, matricula: string, curso: string) {
        super(nome, idade)
        this.matricula = matricula
        this.curso = curso
    }

    exibirDadosAluno(): void {
        console.log(`Aluno: ${this.nome}\nIdade: ${this.idade}\nMatrícula: ${this.matricula}\nCurso: ${this.curso}`)
    }

    apresentar(): void {
        console.log(`Olá, sou o aluno ${this.nome}, tenho ${this.idade} anos e curso ${this.curso}`)
    }
}

class Professor extends Pessoa {
    private readonly disciplina: string;
    private turma: string;

    constructor(nome: string, idade: number, disciplina: string, turma: string) {
        super(nome, idade)
        this.disciplina = disciplina
        this.turma = turma
    }

    exibirDadosProfessor(): void {
        console.log(`Professor: ${this.nome}\nIdade: ${this.idade}\nDisciplina: ${this.disciplina}\nTurma: ${this.turma}`)
    }

    apresentar(): void {
        console.log(`Olá, sou o professor ${this.nome}, tenho ${this.idade} anos e leciono ${this.disciplina}`)
    }
}

const aluno1 = new Aluno("Yan", 26, "10010011", "TADS")
const aluno2 = new Aluno("Ana", 22, "10010012", "SI")
aluno1.apresentar()
aluno2.apresentar()
aluno1.exibirDadosAluno()
aluno2.exibirDadosAluno()

const professor1 = new Professor("Carlos", 40, "TypeScript", "A")
const professor2 = new Professor("Paula", 35, "Banco de Dados", "B")
professor1.apresentar()
professor2.apresentar()
professor1.exibirDadosProfessor()
professor2.exibirDadosProfessor()