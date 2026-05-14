export {}

class Veiculo {
    protected readonly marca: string;
    protected readonly modelo: string;

    constructor(marca: string, modelo: string) {
        this.marca = marca
        this.modelo = modelo
    }
}

class Carro extends Veiculo {
    private quantidadePortas: number;

    constructor(marca: string, modelo: string, quantidadePortas: number) {
        super(marca, modelo)
        this.quantidadePortas = quantidadePortas
    }
}

const carro = new Carro("Fiat", "Chronos", 4)