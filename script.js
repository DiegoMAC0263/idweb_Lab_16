/**
 *  @returns {string}
 */
function generarColorAleatorio() {
    const color = Math.floor(Math.random() * 16777215).toString(16);
    return '#' + color.padStart(6, '0');
}
//EJERCICIO 1:
function inicializarCambioColor() {
    
    const colorBtn = document.getElementById('colorBtn');

    colorBtn.addEventListener('click', function() {
        const nuevoColor = generarColorAleatorio();
        document.body.style.backgroundColor = nuevoColor;
    });
}

//EJERCICIO 2:
function validarFormulario(event) {
    event.preventDefault();

    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const mensajeError = document.getElementById('mensajeError');
    
    mensajeError.textContent = '';
    nombreInput.classList.remove('invalid');
    emailInput.classList.remove('invalid');
    
    let isValid = true;
    let mensaje = '';

    if (nombreInput.value.trim() === '') {
        mensaje += 'El Nombre es obligatorio. ';
        nombreInput.classList.add('invalid');
        isValid = false;
    }

    if (emailInput.value.trim() === '') {
        mensaje += 'El Email es obligatorio. ';
        emailInput.classList.add('invalid');
        isValid = false;
    } else {
        if (!emailInput.value.includes('@')) {
            isValid = false;
        }
    }

    if (!isValid) {
        mensajeError.textContent = mensaje.trim();
        mensajeError.style.color = '#e74c3c';
    } else {
        mensajeError.textContent = '¡Formulario validado y enviado con éxito!';
        mensajeError.style.color = '#2ecc71';
    }
}

function inicializarFormulario() {
    const form = document.getElementById('simpleForm');
    form.addEventListener('submit', validarFormulario);
}


//EJERCICIO 3:
function toggleMenu() {
    const dropdownMenu = document.getElementById('dropdownMenu');
    dropdownMenu.classList.toggle('show');
}

function cerrarMenuSiClickFuera(event) {
    const dropdownMenu = document.getElementById('dropdownMenu');
    const menuBtn = document.getElementById('menuBtn');

    if (!menuBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
        if (dropdownMenu.classList.contains('show')) {
            dropdownMenu.classList.remove('show');
        }
    }
}

function inicializarDropdown() {
    const menuBtn = document.getElementById('menuBtn');
    menuBtn.addEventListener('click', toggleMenu);
    document.addEventListener('click', cerrarMenuSiClickFuera);
}


//EJERCICIO 4:

function generarURLImagenAleatoria(ancho, alto, seed) {
    return `https://picsum.photos/${ancho}/${alto}?random=${seed}`;
}
function cambiarImagenPrincipal(event) {
    const mainImage = document.getElementById('mainImage');
    const thumbnail = event.target;
    
    if (thumbnail.classList.contains('thumbnail')) {
        const newSrc = thumbnail.dataset.fullSrc;
        mainImage.src = newSrc;
    }
}

function inicializarGaleria() {
    const thumbnailsContainer = document.getElementById('thumbnailsContainer');
    const mainImage = document.getElementById('mainImage');
    
    // Generar 4 miniaturas aleatorias
    const numeroMiniaturas = 4;
    for (let i = 1; i <= numeroMiniaturas; i++) {
        const Seed = Math.random() * 10000;
        const thumbnailSrc = generarURLImagenAleatoria(150, 100, Seed);
        const fullImageSrc = generarURLImagenAleatoria(600, 400, Seed);

        const imgElement = document.createElement('img');
        imgElement.src = thumbnailSrc;
        imgElement.alt = `Miniatura ${i}`;
        imgElement.classList.add('thumbnail');
        imgElement.dataset.fullSrc = fullImageSrc;
        
        thumbnailsContainer.appendChild(imgElement);
    }

    const mainImageSeed = Math.random() * 10000;
    mainImage.src = generarURLImagenAleatoria(600, 400, mainImageSeed);
    
    thumbnailsContainer.addEventListener('click', cambiarImagenPrincipal);
}

//EJERCICIO 5:

let count = Math.random();

function updateCounterDisplay() {
    const counterValueElement = document.getElementById('counterValue');
    counterValueElement.textContent = count; 
    if (count < 0) {
        counterValueElement.classList.add('negative');
    } else {
        counterValueElement.classList.remove('negative');
    }
}

function sumar() {
    count++;
    updateCounterDisplay();
}
function restar() {
    count--;
    updateCounterDisplay();
}

function inicializarContador() {
    const addBtn = document.getElementById('addBtn');
    const subtractBtn = document.getElementById('subtractBtn');

    addBtn.addEventListener('click', sumar);
    subtractBtn.addEventListener('click', restar);

    updateCounterDisplay();
}


function inicializarTodo() {
    inicializarCambioColor();
    inicializarFormulario();
    inicializarDropdown();
    inicializarGaleria();
    inicializarContador();
    console.log('Todos los ejercicios han sido inicializados.');
}

document.addEventListener('DOMContentLoaded', inicializarTodo);