const TASA_IGV = 0.18;
const TASA_DESCUENTO = 0.10;
const MONTO_MINIMO_DESCUENTO = 200;

const formulario = document.getElementById("formularioPedido");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");
const detalle = document.getElementById("detalle");

function formatoSoles(valor) {

    return new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN"
    }).format(valor);

}

function calcularPedido(cliente, producto, cantidad, precioUnitario) {

    const subtotal = cantidad * precioUnitario;

    const igv = subtotal * TASA_IGV;

    const totalAntesDescuento = subtotal + igv;

    let descuento = 0;

    if (totalAntesDescuento > MONTO_MINIMO_DESCUENTO) {

        descuento = totalAntesDescuento * TASA_DESCUENTO;

    } else {

        descuento = 0;

    }

    const total = totalAntesDescuento - descuento;

    return {

        cliente: cliente,
        producto: producto,
        cantidad: cantidad,
        precioUnitario: Number(precioUnitario.toFixed(2)),
        subtotal: Number(subtotal.toFixed(2)),
        igv: Number(igv.toFixed(2)),
        descuento: Number(descuento.toFixed(2)),
        total: Number(total.toFixed(2))

    };

}

function escaparHTML(texto) {

    return texto.replace(/[&<>"']/g, function(caracter) {

        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entidades[caracter];

    });

}

function mostrarPedido(pedido) {

    detalle.innerHTML = `

        <div class="fila">
            <span>Cliente:</span>
            <strong>${escaparHTML(pedido.cliente)}</strong>
        </div>

        <div class="fila">
            <span>Producto:</span>
            <strong>${escaparHTML(pedido.producto)}</strong>
        </div>

        <div class="fila">
            <span>Cantidad:</span>
            <strong>${pedido.cantidad}</strong>
        </div>

        <div class="fila">
            <span>Precio unitario:</span>
            <strong>${formatoSoles(pedido.precioUnitario)}</strong>
        </div>

        <hr>

        <div class="fila">
            <span>Subtotal:</span>
            <strong>${formatoSoles(pedido.subtotal)}</strong>
        </div>

        <div class="fila">
            <span>IGV (18%):</span>
            <strong>${formatoSoles(pedido.igv)}</strong>
        </div>

        <div class="fila">
            <span>Descuento:</span>
            <strong>${formatoSoles(pedido.descuento)}</strong>
        </div>

        <div class="fila total">
            <span>Total a pagar:</span>
            <strong>${formatoSoles(pedido.total)}</strong>
        </div>

    `;

    resultado.style.display = "block";

}

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    mensaje.textContent = "";
    resultado.style.display = "none";

    try {

        const cliente = document.getElementById("cliente").value.trim();

        const producto = document.getElementById("producto").value.trim();

        const cantidadTexto = document.getElementById("cantidad").value.trim();

        const precioTexto = document.getElementById("precio").value.trim();

if (!cliente || !producto || !cantidadTexto || !precioTexto) {

            throw new Error("Todos los campos son obligatorios.");

        }


        const cantidad = Number(cantidadTexto);
        const precio = Number(precioTexto);

if (!Number.isFinite(cantidad) || cantidad <= 0) {

            throw new Error("La cantidad debe ser mayor que 0.");

        } else if (!Number.isInteger(cantidad)) {

            throw new Error("La cantidad debe ser un número entero.");

        }

if (!Number.isFinite(precio) || precio <= 0) {

            throw new Error("El precio unitario debe ser mayor que 0.");

        }
const pedido = calcularPedido(
            cliente,
            producto,
            cantidad,
            precio
        );

mostrarPedido(pedido);


   console.log("Pedido registrado (JSON):");

        console.log(JSON.stringify(pedido, null, 2));


    } catch (error) {

        mensaje.textContent = "Error: " + error.message;

        console.error("No se pudo registrar el pedido:", error);

    }

});

