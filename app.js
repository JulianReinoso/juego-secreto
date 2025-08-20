let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
        let elementoHTML = document.querySelector(elemento);
        elementoHTML.innerHTML = texto;
        return;
}

function verificarIntento() {
      let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
      console.log(numeroDeUsuario);
      console.log(numeroSecreto);
      console.log(numeroSecreto === numeroDeUsuario);
      if (numeroSecreto == numeroDeUsuario) {
      asignarTextoElemento('p', 'Acertaste en ' +intentos + (intentos == 1 ? ' intento' : ' intentos'));
      document.getElementById('reiniciar').removeAttribute('disabled');
      //El usuario no acerto
}else if(numeroSecreto < numeroDeUsuario) {
      asignarTextoElemento('p', 'El numero es menor')
} else {
            asignarTextoElemento('p', 'El numero es mayor')
}
      intentos++;
      limpiarCaja();
      return;
}
function limpiarCaja() {
      document.querySelector('#valorUsuario').value = '';
}
function generarNumeroSecreto() {
      let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
      console.log(listaNumerosSorteados);
      if (listaNumerosSorteados.length == numeroMaximo) {

            asignarTextoElemento('p', 'Terminaste el Sorteo');

      } else {

                  if (listaNumerosSorteados.includes(numeroGenerado)) {
                        return generarNumeroSecreto();
                  } else {
                        listaNumerosSorteados.push(numeroGenerado);
                        return numeroGenerado;
                  }
            }
}
function condicionesIniciales() {
      asignarTextoElemento('h1', 'Juego del número secreto');
      asignarTextoElemento('p', 'Elige un número del 1 al ' + numeroMaximo);
      numeroSecreto = generarNumeroSecreto();
      intentos = 1;
}
function reiniciarJuego() {
      limpiarCaja();
      condicionesIniciales();
      document.getElementById('reiniciar').setAttribute('disabled', true);
      
}
condicionesIniciales();



