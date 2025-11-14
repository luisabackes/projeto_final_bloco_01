import readlineSync = require("readline-sync");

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
                
                break;
            case 2:
                console.log("\n\nListar Livros\n\n");
                
                break;
            case 3:
                console.log("\n\nBuscar Livro por Título\n\n");
                
                break;
            case 4:
                console.log("\n\nAtualizar livro\n\n");
                
                break;
            case 5:
                console.log("\n\nDeletar livro\n\n");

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