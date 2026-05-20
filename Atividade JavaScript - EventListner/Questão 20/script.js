const musica = document.getElementById("musica");

document.getElementById("play").addEventListener("click", function(){

    musica.play();

});

document.getElementById("pause").addEventListener("click", function(){

    musica.pause();

});

document.getElementById("volume").addEventListener("input", function(){

    musica.volume = this.value;

});