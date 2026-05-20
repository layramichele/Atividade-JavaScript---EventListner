const form = document.getElementById("formLogin");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if(usuario === "" || senha === ""){
        mensagem.textContent = "Preencha todos os campos!";
        mensagem.style.color = "red";
    }else{
        mensagem.textContent = "Login realizado com sucesso!";
        mensagem.style.color = "green";
    }

});