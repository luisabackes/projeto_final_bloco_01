import readlineSync = require("readline-sync");

import { LivroController } from "./controller/LivroController";
import { LivroDigital } from "./models/LivroDigital";

const controller = new LivroController();


    function main() {

    let opcao: number;

    while (true) {

        console.log("***************************************************");
        console.log("                  LIVRARIA BACKES                  ");
        console.log("***************************************************");
        console.log("                                                   ");
        console.log("              1 - Cadastrar Livro                  ");
        console.log("              2 - Listar Livros                    ");
        console.log("              3 - Buscar Livro por Título          ");
        console.log("              4 - Atualizar livro                  ");
        console.log("              5- Deletar livro                     ");
        console.log("              6 - Sair                             ");
        console.log("***************************************************");
        console.log("                                                   ");

        console.log("Escolha uma opção: ");
        opcao = readlineSync.questionInt("");

        if (opcao == 6) {
            console.log("Saindo...");
            sobre();
            
            return;
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCadastrar Livro\n\n");

                const titulo = readlineSync.question("Título: ");
                const autor = readlineSync.question("Autor: ");
                const preco = parseFloat(readlineSync.question("Preço: "));
                const tamanho = parseFloat(readlineSync.question("Tamanho do arquivo (MB): "));

                const novoLivro = new LivroDigital(0, titulo, autor, preco, tamanho);

                controller.cadastrar(novoLivro);

                console.log("\nLivro cadastrado com sucesso!\n");

                break;

            case 2:
                console.log("\n\nListar Livros\n\n");

                const lista = controller.listar();

                if (lista.length === 0) {
                    console.log("Nenhum livro cadastrado.\n");
                } else {
                    lista.forEach((l: any) => {
                        console.log("----------------------------");
                        l.exibir();
                    });
                    console.log("----------------------------\n");
    }

                break;

           case 3:
                console.log("\n=== Buscar Livro por Título ===\n");

                const termo = readlineSync.question("Digite o título ou parte do título: ");

                const encontrado = controller.buscarPorTitulo(termo);

                if (!encontrado) {
                    console.log("\nNenhum livro encontrado com esse título.\n");
                } else {
                    console.log("\nLivro encontrado:\n");
                    encontrado.exibir();
                    console.log("\n");
    }

            break;

            case 4:
                console.log("\n\nAtualizar livro\n\n");
                
                const idAtualizar = parseInt(readlineSync.question("Digite o ID do livro a atualizar: "));

                const livroAtual = controller.buscarPorId(idAtualizar);

                if (!livroAtual) {
                console.log("\nLivro não encontrado.\n");
                break;
    }

                console.log("\nDeixe em branco para manter o valor atual.\n");

                const novoTitulo = readlineSync.question(`Título [${(livroAtual as any).titulo}]: `) || (livroAtual as any).titulo;
                const novoAutor = readlineSync.question(`Autor [${(livroAtual as any).autor}]: `) || (livroAtual as any).autor;

                const precoInput = readlineSync.question(`Preço [${(livroAtual as any).preco}]: `);
                const novoPreco = precoInput ? parseFloat(precoInput) : (livroAtual as any).preco;

                const tamanhoInput = readlineSync.question(
                    `Tamanho do arquivo (MB) [${(livroAtual as any).tamanhoArquivo ?? 0}]: `
                );
                const novoTamanho = tamanhoInput ? parseFloat(tamanhoInput) : (livroAtual as any).tamanhoArquivo;

                const livroAtualizado = new LivroDigital(
                    (livroAtual as any).id,
                    novoTitulo,
                    novoAutor,
                    novoPreco,
                    novoTamanho
    );

                try {
                    controller.atualizar(livroAtualizado);
                    console.log("\nLivro atualizado com sucesso!\n");
                } catch (error: any) {
                    console.log(`Erro ao atualizar: ${error.message}`);
                }

                break;

            case 5:
                console.log("\n\nDeletar livro\n\n");

                const idDeletar = parseInt(readlineSync.question("Digite o ID do livro a deletar: "));

                try {
                    controller.deletar(idDeletar);
                    console.log("\nLivro deletado com sucesso!\n");
                } catch (error: any) {
                    console.log(`Erro ao deletar: ${error.message}\n`);
                }

                break;
                
            case 6:
                console.log("Saindo...");
                sobre();
                process.exit(0);
                    
                break;

            default:
                console.log("Opção inválida! Tente novamente.");

                break;
        }
    }
}

function sobre(): void {
    console.log("***************************************************");
    console.log("            Obrigado por usar nosso sistema!       ");
    console.log("Desenvolvido por: ");
    console.log("Luisa Backes - luisabackes2002@gmail.com");
    console.log("https://github.com/luisabackes");
    console.log("***************************************************");
}

main();