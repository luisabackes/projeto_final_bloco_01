export abstract class Livro {

    protected id: number;
    protected titulo: string;
    protected autor: string;
    protected preco: number;

    constructor(id: number, titulo: string, autor: string, preco: number) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.preco = preco;
    }

    public abstract exibir(): void;
}