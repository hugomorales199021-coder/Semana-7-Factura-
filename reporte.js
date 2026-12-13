// Ejemplo de datos (reemplazar con los datos de tu formulario o API)
const datosFactura = {
    numero: "001-001-000045",
    fecha: new Date().toLocaleDateString(),
    cliente: {
        nombre: "Juan Pérez",
        identificacion: "1712345678"
    },
    items: [
        { cantidad: 2, descripcion: "Teclado Mecánico", precio: 45.00 },
        { cantidad: 1, descripcion: "Mouse Inalámbrico", precio: 20.00 },
        { cantidad: 3, descripcion: "Cable HDMI", precio: 5.50 }
    ]
};

function cargarFactura() {
    // 1. Llenar cabecera
    document.getElementById("num-factura").textContent = datosFactura.numero;
    document.getElementById("cliente-nombre").textContent = datosFactura.cliente.nombre;
    document.getElementById("cliente-id").textContent = datosFactura.cliente.identificacion;
    document.getElementById("fecha-factura").textContent = datosFactura.fecha;

    // 2. Llenar tabla y calcular subtotal
    const tbody = document.getElementById("detalle-productos");
    tbody.innerHTML = ""; // Limpiar tabla previa
    let subtotalGeneral = 0;

    datosFactura.items.forEach(item => {
        const subtotalItem = item.cantidad * item.precio;
        subtotalGeneral += subtotalItem;

        const fila = `
            <tr>
                <td>${item.cantidad}</td>
                <td>${item.descripcion}</td>
                <td>$${item.precio.toFixed(2)}</td>
                <td>$${subtotalItem.toFixed(2)}</td>
            </tr>
        `;
        tbody.innerHTML += fila;
    });

    // 3. Calcular impuestos y total (ajustar porcentaje de IVA según lo visto en clase)
    const porcentajeIVA = 0.15; 
    const valorIVA = subtotalGeneral * porcentajeIVA;
    const totalPagar = subtotalGeneral + valorIVA;

    // 4. Mostrar totales
    document.getElementById("subtotal").textContent = subtotalGeneral.toFixed(2);
    document.getElementById("iva").textContent = valorIVA.toFixed(2);
    document.getElementById("total").textContent = totalPagar.toFixed(2);
}

// Cargar automáticamente al abrir la página
window.onload = cargarFactura;
