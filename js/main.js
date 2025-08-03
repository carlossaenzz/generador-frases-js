// obtengo los elementos ID del html que voy a usar
const frase = document.getElementById('frase');
const autor = document.getElementById('autor');
const btnFrase = document.getElementById('boton-cambiar-frase');

// esta función genera un número entero aleatorio entre un minimo y un maxímo
function generaEnteroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

// esta función muestra una frase aleatoria del arreglo frases
function mostrarFraseAleatoria() {
    // saca un número aleatorio según la cantidad de frase que hay
    const indiceAleatorio = generaEnteroAleatorio(0, frases.length);
    // obtengo la frase aleatoria usando el indíce
    const fraseAleatoria = frases[indiceAleatorio];

    // obtengo el contenido del html co la frase y el autor
    frase.textContent = `"${fraseAleatoria.texto}"`;
    autor.textContent = `${fraseAleatoria.autor}`;
}

// al hacer clic en el boton se cambia la frase
btnFrase.addEventListener('click', mostrarFraseAleatoria);

// llamo la función 
mostrarFraseAleatoria()