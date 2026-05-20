const botao = document.getElementById("transferir");
const mensagem = document.getElementById("mensagem");

let saldo = 1000;

botao.addEventListener("click", function(){

    const valor = Number(document.getElementById("valor").value);

    if(valor > saldo){
        mensagem.textContent = "Saldo insuficiente!";
        mensagem.style.color = "red";
    }else{

        const confirmar = confirm("Deseja transferir?");

        if(confirmar){
            saldo -= valor;

            mensagem.textContent = "Transferência realizada!";
            mensagem.style.color = "green";
        }

    }

});