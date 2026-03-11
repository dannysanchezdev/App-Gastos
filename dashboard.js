let chart;

window.onload = () => {
    document.getElementById("mesFiltro").value = new Date().getMonth();
    actualizarDashboard();
};

function actualizarDashboard() {
    const mes = parseInt(document.getElementById("mesFiltro").value);
    const año = new Date().getFullYear();
    const gastos = JSON.parse(localStorage.getItem("gastos")) || [];
    
    const filtrados = gastos.filter(g => {
        const d = new Date(g.fecha + "T00:00:00");
        return d.getMonth() === mes && d.getFullYear() === año;
    });

    let totalGasto = 0;
    const catData = {};
    const gastosPorDia = {}; 

    filtrados.forEach(g => {
        const sub = g.precio * g.cantidad;
        totalGasto += sub;
        catData[g.categoria] = (catData[g.categoria] || 0) + sub;
        
        const diaGasto = new Date(g.fecha + "T00:00:00").getDate();
        gastosPorDia[diaGasto] = (gastosPorDia[diaGasto] || 0) + sub;
    });

    const ingresoMes = parseFloat(localStorage.getItem(`ingreso_${año}_${mes}`) || 0);
    const balance = ingresoMes - totalGasto;

    document.getElementById("resumen").innerHTML = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:15px;">
            <div style="background:#e8f4fd; padding:10px; border-radius:10px; text-align:center;">
                <small>Ingresos</small><br><strong>$${ingresoMes.toFixed(2)}</strong>
            </div>
            <div style="background:#fff2f2; padding:10px; border-radius:10px; text-align:center;">
                <small>Gastos</small><br><strong>$${totalGasto.toFixed(2)}</strong>
            </div>
        </div>
        <div style="text-align:center; padding:8px; border-radius:10px; background:${balance < 0 ? '#fee' : '#efe'}; color:${balance < 0 ? '#e74c3c' : '#27ae60'}; border: 1px solid;">
            Balance: $${balance.toFixed(2)}
        </div>
    `;

    // Generar Calendario Semáforo
    const diasEnMes = new Date(año, mes + 1, 0).getDate();
    let calHTML = '<div class="calendar-grid">';
    ['D','L','M','X','J','V','S'].forEach(d => calHTML += `<div class="day-name">${d}</div>`);

    for(let i=1; i<=diasEnMes; i++) {
        const gastoHoy = gastosPorDia[i] || 0;
        let nivel = "";
        if (gastoHoy > 0) {
            if (gastoHoy < 200) nivel = "gastos-bajo";      // Verde
            else if (gastoHoy < 600) nivel = "gastos-medio"; // Amarillo
            else nivel = "gastos-alto";                     // Rojo
        }
        calHTML += `<div class="calendar-day ${nivel}">${i}</div>`;
    }
    calHTML += '</div>';
    document.getElementById("calendarioContenedor").innerHTML = calHTML;

    // Gráfica
    if (chart) chart.destroy();
    chart = new Chart(document.getElementById('grafica'), {
        type: 'doughnut',
        data: {
            labels: Object.keys(catData),
            datasets: [{ 
                data: Object.values(catData), 
                backgroundColor: ['#4a90e2','#2ecc71','#f1c40f','#e67e22','#e74c3c','#9b59b6']
            }]
        },
        options: { plugins: { legend: { position: 'bottom' } } }
    });
}