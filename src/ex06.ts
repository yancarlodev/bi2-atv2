export {}

class Pessoa {
    protected readonly nome: string;
    protected readonly idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome
        this.idade = idade
    }

    apresentar(): void {
        console.log(`Olá meu nome é ${this.nome}, e tenho ${this.idade}`)
    }
}

class Aluno extends Pessoa {
    private matricula: string;
    private curso: string;

    constructor(nome: string, idade: number, matricula: string, curso: string) {
        super(nome, idade)
        this.matricula = matricula
        this.curso = curso
    }

    exibirDadosAluno(): void {
        console.log(`Olá meu nome é ${this.nome}, e tenho ${this.idade}. Curso ${this.curso} e minha matrícula é ${this.matricula}`)
    }
}

class Professor extends Pessoa {
    private readonly disciplina: string;

    constructor(nome: string, idade: number, disciplina: string) {
        super(nome, idade)
        this.disciplina = disciplina
    }

    getDisciplina(): string {
        return this.disciplina
    }

    apresentar(): void {
        console.log(`Olá meu nome é ${this.nome}, e tenho ${this.idade} e leciono a disciplina ${this.disciplina}`)
    }
}

class Coordenador extends Pessoa {
    private readonly numeroRegistro: string;
    private readonly anosExperiencia: number;

    constructor(nome: string, idade: number, numeroRegistro: string, anosExperiencia: number) {
        super(nome, idade)
        this.numeroRegistro = numeroRegistro
        this.anosExperiencia = anosExperiencia
    }

    gerenciar(): void {
        console.log(`${this.nome} está gerenciando a coordenação há ${this.anosExperiencia} anos`)
    }

    apresentar(): void {
        console.log(`Olá, sou o coordenador ${this.nome}, tenho ${this.idade} anos e registro ${this.numeroRegistro}`)
    }
}

const pessoa = new Pessoa("Yan", 26)
pessoa.apresentar()

const aluno = new Aluno("Yan", 26, "10010011", "TADS")
aluno.apresentar()
aluno.exibirDadosAluno()

const professor = new Professor("Yan", 26, "TADS")
professor.apresentar()
console.log(`Disciplina: ${professor.getDisciplina()}`)

const coordenador = new Coordenador("Ana", 45, "12345", 10)
coordenador.apresentar()
coordenador.gerenciar()