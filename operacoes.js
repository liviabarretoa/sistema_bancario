const { titulares, cpfs, saldos } = require("./dados");

const prompt = require('prompt-sync')();

function verSaldo(index)
{
    console.log(
        "Seu saldo atual é de: R$" +
        saldos[index].toFixed(2)
    );
}

function sacar(index)
{
    const valor = parseFloat(
        prompt("Valor do saque: R$")
    );

    if(valor <= 0)
    {
        console.log("Valor inválido.");
        return;
    }

    if(valor > saldos[index])
    {
        console.log("Saldo insuficiente!");
        return;
    }

    saldos[index] -= valor;

    console.log(
        "Saque de R$" +
        valor.toFixed(2),
        "realizado com sucesso!"
    );
}

function depositar(index)
{
    const valor = parseFloat(
        prompt("Informe o valor do depósito: R$")
    );

    if(valor <= 0)
    {
        console.log("Valor inválido.");
        return;
    }

    saldos[index] += valor;

    console.log(
        "Depósito de R$" +
        valor.toFixed(2),
        "realizado com sucesso!"
    );
}

function transferir(index)
{
    const cpfDestinatario = prompt(
        "Informe o CPF do destinatário: "
    );

    const indexDestinatario =
        cpfs.indexOf(cpfDestinatario);

    if(indexDestinatario == -1)
    {
        console.log(
            "Conta do destinatário não encontrada."
        );
        return;
    }

    const valor = parseFloat(
        prompt(
            "Informe o valor da transferência: R$"
        )
    );

    if(valor <= 0)
    {
        console.log("Valor inválido.");
        return;
    }

    if(valor > saldos[index])
    {
        console.log("Saldo insuficiente.");
        return;
    }

    saldos[index] -= valor;
    saldos[indexDestinatario] += valor;

    console.log(
        "Transferência de R$" +
        valor.toFixed(2),
        " para " +
        titulares[indexDestinatario] +
        " feita com sucesso!"
    );
}

module.exports = {
    verSaldo,
    sacar,
    depositar,
    transferir
};
