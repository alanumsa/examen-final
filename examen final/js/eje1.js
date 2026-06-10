const formulario = document.getElementById("formularioDanza");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(e){
    e.preventDefault();

    let danza = document.getElementById("danza").value;

    mensaje.innerHTML = "Tu danza favorita es: " + danza;
});