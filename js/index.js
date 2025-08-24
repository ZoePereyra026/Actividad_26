// Aquí realizamos un la consulta de la promesa, esperando su respuesta asíncrona
fetch('https://randomuser.me/api/')
    .then(response => response.json())
    .then(data => {
        //manipulamos la respuesta
        renderizarDatosUsuario(data);
    });

/* ---------------------------- CONSIGNA 1 ---------------------------- */

function renderizarDatosUsuario(datos) {
    // Aquí deben desarrollar una función que muestre en pantalla:
    // la foto, el nombre completo del usuario y su email.
    // Esto debe estar basado en la info que nos llega desde la API e insertarse en el HTML.
    const usuario = datos.results[0];

    const foto = usuario.picture.large;
    const nombreCompleto = `${usuario.name.title} ${usuario.name.first} ${usuario.name.last}`;
    const email = usuario.email;

    const contenedor = document.querySelector('.tarjeta');
    if (!contenedor) {
        console.error('No se encontró el div con clase "tarjeta"');
        return;
    }

    contenedor.innerHTML = '';

    const imagen = document.createElement('img');
    const nombre = document.createElement('h2');
    const correo = document.createElement('p');

    imagen.src = foto;
    imagen.alt = `Foto de ${nombreCompleto}`;
    nombre.textContent = nombreCompleto;
    correo.textContent = email;

    contenedor.appendChild(imagen);
    contenedor.appendChild(nombre);
    contenedor.appendChild(correo);
}

/* --------------------------- CONSIGNA 2 (extra) --------------------------- */
// Aqui pueden ir por el punto extra de utilizar el boton que se encuentra comentado en el HTML
// Pueden descomentar el código del index.html y usar ese boton para ejecutar un nuevo pedido a la API, sin necesidad de recargar la página.
// Es criterio del equipo QUÉ bloque del código debe contenerse dentro de una función para poder ser ejecutada cada vez que se escuche un click.
// function renderizarDatosUsuario(datos) {
// const usuario = datos.results[0];
// const tarjeta = document.querySelector(".tarjeta");

//   tarjeta.innerHTML = `
//     <img src="${usuario.picture.large}" alt="Foto de ${usuario.name.first}" />
//     <h2>${usuario.name.first} ${usuario.name.last}</h2>
//     <p>Email: ${usuario.email}</p>
//   `;
// }

// function obtenerUsuario() {
//   fetch("https://randomuser.me/api/")
//     .then(response => response.json())
//     .then(data => renderizarDatosUsuario(data))
//     .catch(error => console.error("Error al obtener usuario:", error));
// }

// Carga inicial
// window.addEventListener("DOMContentLoaded", obtenerUsuario);

// Activar botón
// const boton = document.querySelector("#random");
// boton.addEventListener("click", obtenerUsuario);

