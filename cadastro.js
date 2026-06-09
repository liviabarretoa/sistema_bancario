const { titulares, cpfs, saldos } = require("./dados");

const prompt = require('prompt-sync')();

function cadastrarCliente()
{
    console.log("\n=== CADASTRAR CLIENTE ===");

    const nome = prompt("Informe o seu nome: ");
    const cpf = prompt("Informe o seu CPF: ");

    if(cpfs.includes(cpf))
    {
        console.log("CPF já cadastrado!");
        return;
    }

    const depositoInicial = parseFloat(
        prompt("Informe o valor do seu depósito inicial: R$")
    );

    if(depositoInicial < 0)
    {
        console.log("Valor inválido!");
        return;
    }

    titulares.push(nome);
    cpfs.push(cpf);
    saldos.push(depositoInicial);

    console.log(
        "Cliente",
        nome,
        "cadastrado com sucesso!"
    );
}

module.exports = {
    cadastrarCliente
};