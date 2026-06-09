const {
    cadastrarCliente
} = require("./cadastro");

const {
    acessarConta
} = require("./conta");

const prompt = require('prompt-sync')();

function menu()
{
    let opcao = "";

    do
    {
        console.log(
            "\n=== Bem-vindo(a) ao Banco Brogni! ==="
        );

        console.log(
            "1. Cadastrar Cliente"
        );

        console.log(
            "2. Acessar conta"
        );

        console.log(
            "3. Sair"
        );

        opcao = parseFloat(
            prompt(
                "Informe qual opção você deseja (1, 2 ou 3): "
            )
        );

        switch(opcao)
        {
            case 1:
                cadastrarCliente();
                break;

            case 2:
                acessarConta();
                break;

            case 3:
                console.log(
                    "Encerrando o sistema..."
                );
                break;

            default:
                console.log(
                    "Opção inválida!"
                );
        }

    } while(opcao !== 3);
}

menu();