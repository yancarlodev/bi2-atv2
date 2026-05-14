export {}

class Veiculo {
    protected readonly marca: string;
    protected readonly modelo: string;

    constructor(marca: string, modelo: string) {
        this.marca = marca
        this.modelo = modelo
    }

    exibirDados(): void {
        console.log(`Marca: ${this.marca}\nModelo: ${this.modelo}`)
    }
}

class Carro extends Veiculo {
    private quantidadePortas: number;

    constructor(marca: string, modelo: string, quantidadePortas: number) {
        super(marca, modelo)
        this.quantidadePortas = quantidadePortas
    }

    calcularIpva(): void {
        console.log(`IPVA do ${this.modelo}: R$ ${this.quantidadePortas * 100}`)
    }

    exibirDados(): void {
        console.log(`Marca: ${this.marca}\nModelo: ${this.modelo}\nPortas: ${this.quantidadePortas}`)
    }
}

class Moto extends Veiculo {
    private cilindradas: number;

    constructor(marca: string, modelo: string, cilindradas: number) {
        super(marca, modelo)
        this.cilindradas = cilindradas
    }

    verificarcnh(): void {
        console.log(`Para pilotar ${this.modelo} precisa de CNH categoria A`)
    }

    exibirDados(): void {
        console.log(`Marca: ${this.marca}\nModelo: ${this.modelo}\nCilindradas: ${this.cilindradas}`)
    }
}

class Caminhao extends Veiculo {
    private capacidadeCarga: number;

    constructor(marca: string, modelo: string, capacidadeCarga: number) {
        super(marca, modelo)
        this.capacidadeCarga = capacidadeCarga
    }

    verificarEixo(): void {
        console.log(`O caminhão ${this.modelo} tem capacidade de ${this.capacidadeCarga} toneladas`)
    }

    exibirDados(): void {
        console.log(`Marca: ${this.marca}\nModelo: ${this.modelo}\nCapacidade: ${this.capacidadeCarga}t`)
    }
}

const carro = new Carro("Fiat", "Cronos", 4)
carro.exibirDados()
carro.calcularIpva()

const moto = new Moto("Honda", "Biz", 125)
moto.exibirDados()
moto.verificarcnh()

const caminhao = new Caminhao("Volvo", "FH", 30)
caminhao.exibirDados()
caminhao.verificarEixo()