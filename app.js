const inputAmigo = document.getElementById("amigo");
const listaAmigos = [];
const miListAmigos = document.getElementById ("listaAmigos");
const miResultado = document.getElementById ("resultado")

function agregarAmigo(){
    if (inputAmigo.value == ""){
    alert("Por favor, ingresa un nombre")
    }
  listaAmigos.push(inputAmigo.value);
  //miListAmigos.innerHTML = miListAmigos.innerHTML + inputAmigo.value;
  miListAmigos.innerHTML += `<li>${inputAmigo.value}</li>`;

}

function sortearAmigo(){
const random = Math.floor(Math.random() * listaAmigos.length);
const amigoSecreto = listaAmigos[random];
miResultado.innerHTML = `<li>El amigo secreto es: ${amigoSecreto}</li>`;
}