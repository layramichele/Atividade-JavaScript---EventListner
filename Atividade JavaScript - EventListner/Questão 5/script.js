const senha = document.getElementById("senha");
const resultado = document.getElementById("resultado");

senha.addEventListener("keyup", function(){

    const tamanho = senha.value.length;

    if(tamanho < 6){
        resultado.textContent = "Senha fraca";
        resultado.style.color = "red";
    }else if(tamanho <= 8){
        resultado.textContent = "Senha média";
        resultado.style.color = "orange";
    }else{
        resultado.textContent = "Senha forte";
        resultado.style.color = "green";
    }

});