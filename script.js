const pantalla = document.getElementById('pantalla');

function agregar(valor) {
    if (pantalla.innerText === '0' || pantalla.innerText === 'Error') {
        pantalla.innerText = valor;
    } else {
        pantalla.innerText += valor;
    }
}

function limpiar() {
    pantalla.innerText = '0';
}

function borrar() {
    if (pantalla.innerText.length > 1 && pantalla.innerText !== 'Error') {
        pantalla.innerText = pantalla.innerText.slice(0, -1);
    } else {
        pantalla.innerText = '0';
    }
}

function calcular() {
    try {
        let expresion = pantalla.innerText;
        let resultado = new Function('return ' + expresion)();
        pantalla.innerText = resultado;
    } catch (e) {
        pantalla.innerText = 'Error';
    }
}