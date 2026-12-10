
// ======================================
// 1. CONSTANTES
// ======================================

const TASA_IGV = 0.18;
const TASA_DESCUENTO = 0.10;
const MONTO_MINIMO_DESCUENTO = 200;


// ======================================
// 2. ELEMENTOS DEL HTML
// ======================================

const formulario = document.getElementById("formularioPedido");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");
const detalle = document.getElementById("detalle");


// ======================================
// 3. FUNCIÓN PARA FORMATEAR SOLES
// ======================================

function formatoSoles(valor) {

    return new Intl.NumberFormat("es-PE", {
        style: "currency",
        currency: "PEN"
    }).format(valor);

}


// ======================================
// 4. FUNCIÓN PARA CALCULAR EL PEDIDO
// ======================================

function calcularPedido(cliente, producto, cantidad, precioUnitario) {

    // Calcular subtotal
    const subtotal = cantidad * precioUnitario;

    // Calcular IGV
    const igv = subtotal * TASA_IGV;

    // Calcular total antes del descuento
    const totalAntesDescuento = subtotal + igv;

    // Variable para el descuento
    let descuento = 0;

    // Aplicar descuento del 10%
    if (totalAntesDescuento > MONTO_MINIMO_DESCUENTO) {

        descuento = totalAntesDescuento * TASA_DESCUENTO;

    } else {

        descuento = 0;

    }

    // Calcular total final
    const total = totalAntesDescuento - descuento;

    // Retornar los datos como objeto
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


// ======================================
// 5. FUNCIÓN PARA EVITAR HTML INSEGURO
// ======================================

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


// ======================================
// 6. FUNCIÓN PARA MOSTRAR RESULTADOS
// ======================================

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


// ======================================
// 7. EVENTO PARA REGISTRAR EL PEDIDO
// ======================================

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    mensaje.textContent = "";
    resultado.style.display = "none";

    try {

        // Obtener los datos del formulario
        const cliente = document.getElementById("cliente").value.trim();

        const producto = document.getElementById("producto").value.trim();

        const cantidadTexto = document.getElementById("cantidad").value.trim();

        const precioTexto = document.getElementById("precio").value.trim();


        // ======================================
        // 8. VALIDAR CAMPOS VACÍOS
        // ======================================

        if (!cliente || !producto || !cantidadTexto || !precioTexto) {

            throw new Error("Todos los campos son obligatorios.");

        }


        // Convertir los valores a números
        const cantidad = Number(cantidadTexto);
        const precio = Number(precioTexto);


        // ======================================
        // 9. VALIDAR CANTIDAD
        // ======================================

        if (!Number.isFinite(cantidad) || cantidad <= 0) {

            throw new Error("La cantidad debe ser mayor que 0.");

        } else if (!Number.isInteger(cantidad)) {

            throw new Error("La cantidad debe ser un número entero.");

        }


        // ======================================
        // 10. VALIDAR PRECIO
        // ======================================

        if (!Number.isFinite(precio) || precio <= 0) {

            throw new Error("El precio unitario debe ser mayor que 0.");

        }


        // ======================================
        // 11. CALCULAR EL PEDIDO
        // ======================================

        const pedido = calcularPedido(
            cliente,
            producto,
            cantidad,
            precio
        );


        // ======================================
        // 12. MOSTRAR RESULTADO EN PANTALLA
        // ======================================

        mostrarPedido(pedido);


        // ======================================
        // 13. MOSTRAR JSON EN CONSOLA
        // ======================================

        console.log("Pedido registrado (JSON):");

        console.log(JSON.stringify(pedido, null, 2));


    } catch (error) {

        // Manejo básico de errores
        mensaje.textContent = "Error: " + error.message;

        console.error("No se pudo registrar el pedido:", error);

    }

});

