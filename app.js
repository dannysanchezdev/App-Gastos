// Autocompletar fecha al iniciar
window.onload = () => document.getElementById('fecha').valueAsDate = new Date();

function sumarIngreso() {
    const monto = parseFloat(document.getElementById("ingresoLibre").value);
    if (monto > 0) {
        const hoy = new Date();
        const clave = `ingreso_${hoy.getFullYear()}_${hoy.getMonth()}`;
        let actual = parseFloat(localStorage.getItem(clave) || 0);
        localStorage.setItem(clave, actual + monto);
        
        document.getElementById("ingresoLibre").value = "";
        alert("¡Dinero añadido a tu presupuesto mensual!");
    }
}

function guardar() {
    const producto = document.getElementById("producto").value;
    const categoria = document.getElementById("categoria").value;
    const cantidad = parseInt(document.getElementById("cantidad").value);
    const precio = parseFloat(document.getElementById("precio").value);
    const fecha = document.getElementById("fecha").value;

    if (producto && precio > 0 && fecha) {
        let gastos = JSON.parse(localStorage.getItem("gastos")) || [];
        gastos.push({ producto, categoria, cantidad, precio, fecha });
        localStorage.setItem("gastos", JSON.stringify(gastos));
        alert("Gasto registrado");
        location.reload();
    } else {
        alert("Por favor rellena los datos.");
    }
}