import { Livro } from "../models/Livro";
import { LivroRepository } from "../repositories/LivroRepository";

export class LivroController implements LivroRepository {
  
  private listaLivros: Livro[] = [];
  private idCounter: number = 1;

  cadastrar(livro: Livro): void {
   
    (livro as any).id = this.idCounter++;
    this.listaLivros.push(livro);
  }

  listar(): Livro[] {
    return [...this.listaLivros];
  }

  buscarPorId(id: number): Livro | null {
    const found = this.listaLivros.find((l: any) => (l as any).id === id);
    return found ?? null;
  }

  atualizar(livro: Livro): void {
    const idx = this.listaLivros.findIndex((l: any) => (l as any).id === (livro as any).id);
    if (idx === -1) {
      throw new Error("Livro não encontrado para atualizar.");
    }
    this.listaLivros[idx] = livro;
  }

  deletar(id: number): void {
    const idx = this.listaLivros.findIndex((l: any) => (l as any).id === id);
    if (idx === -1) {
      throw new Error("Livro não encontrado para deletar.");
    }
    this.listaLivros.splice(idx, 1);
  }

  buscarPorTitulo(titulo: string): Livro | null {
    const t = titulo.trim().toLowerCase();
    const found = this.listaLivros.find((l: any) => (l as any).titulo.toLowerCase().includes(t));
    return found ?? null;
  }
}