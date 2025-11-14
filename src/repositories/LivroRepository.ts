import { Livro } from "../models/Livro";

export interface LivroRepository {
  
  cadastrar(livro: Livro): void;
  listar(): Livro[];
  buscarPorId(id: number): Livro | null;
  atualizar(livro: Livro): void;
  deletar(id: number): void;
}