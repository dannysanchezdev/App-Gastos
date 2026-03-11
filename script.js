if(localStorage.getItem("sesion") !== "activa"){

window.location.href = "login.html";

}

let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

document.getElementById("formGasto").addEventListener("submit", function(e){

e.preventDefault();

let producto = document.getElementById("producto").value;
let categoria = document.getElementById("categoria").value;
let cantidad = parseInt(document.getElementById("cantidad").value);
let precio = parseFloat(document.getElementById("precio").value);
let fecha = document.getElementById("fecha").value;

let total = cantidad * precio;

let gasto = {

producto,
categoria,
cantidad,
precio,
fecha,
total

};

gastos.push(gasto);

localStorage.setItem("gastos",JSON.stringify(gastos));

alert("Gasto guardado");

this.reset();

});

function irDashboard(){

window.location.href = "dashboard.html";

}

function irHistorial(){

window.location.href = "historial.html";

}

function logout(){

localStorage.removeItem("sesion");

window.location.href = "login.html";

}