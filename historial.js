let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

function mostrar(lista) {
    const tabla = document.getElementById("tabla-cuerpo");
    tabla.innerHTML = "";

    lista.sort((a, b) => new Date(b.fecha) - new Date(a.fecha)).forEach((g, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${g.fecha}<br><b>${g.producto}</b></td>
                <td>${g.categoria}</td>
                <td>$${(g.precio * g.cantidad).toFixed(2)}</td>
                <td><button onclick="eliminar(${index})" style="background:#ff4757; color:white; padding:5px; margin:0; font-size:10px; width:auto;">X</button></td>
            </tr>`;
    });
}

function eliminar(index) {
    if(confirm("¿Borrar este gasto?")) {
        gastos.splice(index, 1);
        localStorage.setItem("gastos", JSON.stringify(gastos));
        mostrar(gastos);
    }
}

function filtrar() {
    const f = document.getElementById("filtro").value;
    mostrar(f ? gastos.filter(g => g.fecha === f) : gastos);
}

mostrar(gastos);