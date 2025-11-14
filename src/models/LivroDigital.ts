import { Livro } from "./Livro";

export class LivroDigital extends Livro {
  
    private tamanhoArquivo: number; // em MB

  constructor(id: number, titulo: string, autor: string, preco: number, tamanhoArquivo: number) {
    super(id, titulo, autor, preco);
    this.tamanhoArquivo = tamanhoArquivo;
  }

  public exibir(): void {

    console.log(`ID: ${this.id}`);
    console.log(`Título: ${this.titulo}`);
    console.log(`Autor: ${this.autor}`);
    console.log(`Preço: R$ ${this.preco}`);
    console.log(`Tamanho do Arquivo: ${this.tamanhoArquivo} MB`);
  }
}