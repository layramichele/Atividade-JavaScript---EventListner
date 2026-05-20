const iniciar = document.getElementById("iniciar");
const semaforo = document.getElementById("semaforo");

iniciar.addEventListener("click", function(){

    semaforo.style.backgroundColor = "green";

    setTimeout(() => {
        semaforo.style.backgroundColor = "yellow";
    }, 2000);

    setTimeout(() => {
        semaforo.style.backgroundColor = "red";
    }, 4000);

});