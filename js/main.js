const contenedor = document.getElementById("contenedorCelulares");
const mensaje = document.getElementById("mensaje");
const buscador = document.getElementById("buscador");

let celulares = [];

async function cargarCelulares() {

    try {

        mensaje.textContent = "Cargando celulares...";

        const respuesta = await fetch("./data/productos.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar la información.");
        }

        celulares = await respuesta.json();

        renderizarCelulares(celulares);

    } catch (error) {

        Swal.fire({
            icon: "error",
            title: "Error",
            text: error.message
        });

    } finally {

        mensaje.textContent = "Catálogo actualizado de celulares";

    }

}

function renderizarCelulares(lista) {

    contenedor.innerHTML = "";

    for (const celular of lista) {

        contenedor.innerHTML += `
            <div class="tarjeta">

                <div class="info">

                    <h3>${celular.modelo}</h3>

                    <p><strong>Marca:</strong> ${celular.marca}</p>

                    <p class="precio">$${celular.precio}</p>

                    <p class="stock">
                        Stock: ${celular.stock}
                    </p>

                    <button
                        class="btnComprar"
                        onclick="comprarCelular(${celular.id})">
                        Comprar
                    </button>

                </div>

            </div>
        `;
    }

}

function comprarCelular(id) {

    const celular = celulares.find(
        celular => celular.id === id
    );

    if (celular.stock > 0) {

        celular.stock--;

        renderizarCelulares(celulares);

        Swal.fire({
            icon: "success",
            title: "Compra realizada",
            text: `Compraste un ${celular.modelo}`
        });

    } else {

        Swal.fire({
            icon: "warning",
            title: "Sin stock",
            text: "No quedan unidades disponibles."
        });

    }

}

buscador.addEventListener("keyup", () => {

    const texto = buscador.value.toLowerCase();

    const resultado = celulares.filter(
        celular =>
            celular.modelo.toLowerCase().includes(texto) ||
            celular.marca.toLowerCase().includes(texto)
    );

    renderizarCelulares(resultado);

});

cargarCelulares();