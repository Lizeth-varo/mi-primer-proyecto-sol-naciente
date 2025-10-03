document.addEventListener('DOMContentLoaded', function () {
    // VALIDACIÓN DEL FORMULARIO
    const form = document.querySelector('form');
    form.addEventListener('submit', function (e) {
        const nombre = document.getElementById('nombre');
        const email = document.getElementById('email');
        const telefono = document.getElementById('telefono');
        const mensaje = document.getElementById('mensaje');

        if (nombre.value.trim().split(' ').length < 2) {
            alert('Por favor, ingresa tu nombre completo (nombre y apellido).');
            nombre.focus();
            e.preventDefault();
            return;
        }

        if (!email.value.includes('@') || !email.value.includes('.')) {
            alert('Por favor, ingresa un correo electrónico válido.');
            email.focus();
            e.preventDefault();
            return;
        }

        if (telefono.value && !/^\+?\d{7,15}$/.test(telefono.value)) {
            alert('El número de teléfono debe tener entre 7 y 15 dígitos.');
            telefono.focus();
            e.preventDefault();
            return;
        }

        if (mensaje.value.trim() === '') {
            alert('Por favor, escribe un mensaje.');
            mensaje.focus();
            e.preventDefault();
            return;
        }

        alert('Formulario enviado correctamente.');
    });

    // CARRITO
    const botonesCarrito = document.querySelectorAll('.agregar-carrito');
    const listaCarrito = document.getElementById('lista-carrito');
    const totalCarrito = document.getElementById('total-carrito');
    const contenedorCarrito = document.getElementById('carrito');
    const btnVaciar = document.getElementById('vaciar-carrito');

    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

    function actualizarCarrito() {
        listaCarrito.innerHTML = '';
        let total = 0;

        carrito.forEach((producto, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                ${producto.nombre} - ${producto.precio}
                <button onclick="eliminarProducto(${index})">&times;</button>
            `;
            listaCarrito.appendChild(li);

            const precioNumerico = parseFloat(producto.precio.replace('$', '').replace(',', '.'));
            total += precioNumerico;
        });

        totalCarrito.textContent = `$${total.toFixed(2)}`;
        localStorage.setItem('carrito', JSON.stringify(carrito));

        // Mostrar carrito si hay productos
        contenedorCarrito.style.display = carrito.length > 0 ? 'block' : 'none';
    }

    botonesCarrito.forEach(boton => {
        boton.addEventListener('click', function (e) {
            e.preventDefault();
            const producto = this.closest('.card');
            const nombre = producto.querySelector('.card-title').innerText;
            const precio = producto.querySelector('.fw-bold').innerText;

            carrito.push({ nombre, precio });
            actualizarCarrito();
        });
    });

    btnVaciar.addEventListener('click', function () {
        carrito = [];
        actualizarCarrito();
    });

    window.eliminarProducto = function(index) {
        carrito.splice(index, 1);
        actualizarCarrito();
    }

    // Mostrar productos si ya estaban en localStorage
    actualizarCarrito();
});
// Mostrar carrito inicialmente si hay productos
document.getElementById('carrito').style.display = (JSON.parse(localStorage.getItem('carrito')) || []).length > 0 ? 'block' : 'none';

// Lógica para Finalizar Compra
document.getElementById('finalizar-compra').addEventListener('click', function () {
    const listaCarrito = document.querySelectorAll('#lista-carrito li');
    
    if (listaCarrito.length === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de finalizar la compra.');
        return;
    }

    let resumen = "Resumen de tu compra:\n\n";
    listaCarrito.forEach(item => {
        resumen += `- ${item.innerText}\n`;
    });

    resumen += `\nTotal a pagar: ${document.getElementById('total-carrito').innerText}`;

    alert(resumen);
    
    // Aquí puedes luego conectar con un servidor real
    // Por ahora, simulamos finalización y vaciamos el carrito
    document.getElementById('lista-carrito').innerHTML = '';
    document.getElementById('total-carrito').textContent = '$0.00';
});
document.getElementById('carrito').style.display = (JSON.parse(localStorage.getItem('carrito')) || []).length > 0 ? 'block' : 'none';
