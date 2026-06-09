const { cpfs, titulares } =
    require("./dados");

const {
    verSaldo,
    sacar,
    depositar,
    transferir
} = require("./operacoes");

const prompt = require('prompt-sync')();

function acessarConta()
{
    console.log("\n=== ACESSAR CONTA ===");

    const cpfLogin =
        prompt("Informe seu CPF: ");

    const index =
        cpfs.indexOf(cpfLogin);

    if(index == -1)
    {
        console.log("CPF não encontrado!");
        return;
    }

    console.log(
        "Bem-vindo(a)",
        titulares[index] + "!"
    );

    menuConta(index);
}

function menuConta(index)
{
    let opcao = "";

    do
    {
        console.log(
            "\n=== CONTA DE",
            titulares[index],
            "==="
        );

        console.log("1. Ver saldo");
        console.log("2. Sacar");
        console.log("3. Depositar");
        console.log("4. Transferir (PIX)");
        console.log("5. Sair (Logout)");

        opcao = parseFloat(
            prompt(
                "Escolha uma opção (1, 2, 3, 4 ou 5): "
            )
        );

        switch(opcao)
        {
            case 1:
                verSaldo(index);
                break;

            case 2:
                sacar(index);
                break;

            case 3:
                depositar(index);
                break;

            case 4:
                transferir(index);
                break;

            case 5:
                console.log(
                    "Você saiu da conta."
                );
                break;

            default:
                console.log(
                    "Opção inválida."
                );
        }

    } while(opcao !== 5);
}

module.exports = {
    acessarConta
};