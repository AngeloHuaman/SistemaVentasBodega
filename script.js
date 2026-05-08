const productos = [
    { nombre: "Arroz 1kg", precio: 4.50, stock: 50, img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=100" },
    { nombre: "Leche Gloria", precio: 4.20, stock: 8, img: "https://images.unsplash.com/photo-1550586678-f7225f03c44b?w=100" },
    { nombre: "Aceite 1L", precio: 8.90, stock: 15, img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=100" }
];

let db = JSON.parse(localStorage.getItem('bodega_final')) || productos;

function irA(url) { window.location.href = url; }

function autoBuscar() {
    const txt = document.getElementById('nombreInput').value.toLowerCase();
    const item = db.find(i => i.nombre.toLowerCase().includes(txt) && txt !== "");
    if (item) {
        document.getElementById('pV').innerText = `S/ ${item.precio.toFixed(2)}`;
        document.getElementById('sV').innerText = item.stock;
    }
}

function operar(tipo) {
    const nom = document.getElementById('nombreInput').value;
    const cant = parseInt(document.getElementById('cantInput').value);
    let item = db.find(i => i.nombre.toLowerCase() === nom.toLowerCase());

    if (item) {
        if (tipo === 'quitar') item.stock -= cant;
        else item.stock += cant;
        localStorage.setItem('bodega_final', JSON.stringify(db));
        alert("¡Operación guardada exitosamente!");
        location.reload();
    }
}

function verificarAlertas() {
    const cont = document.getElementById('contenedor-alertas');
    const bajos = db.filter(i => i.stock <= 10);
    bajos.forEach(p => {
        cont.innerHTML += `<div class="alert alert-danger">⚠️ <b>${p.nombre}</b> tiene stock crítico: ${p.stock}</div>`;
    });
}

function actualizarIU() {
    const tbody = document.getElementById('tabla-datos');
    if (!tbody) return;
    db.forEach(i => {
        tbody.innerHTML += `<tr>
            <td><img src="${i.img}" class="img-mini"></td>
            <td>${i.nombre}</td>
            <td>S/ ${i.precio.toFixed(2)}</td>
            <td><span class="badge ${i.stock <= 10 ? 'bg-danger':'bg-success'}">${i.stock}</span></td>
        </tr>`;
    });
    renderGrafica();
}

function renderGrafica() {
    const ctx = document.getElementById('graficaBodega');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: db.map(i => i.nombre),
            datasets: [{ label: 'Stock', data: db.map(i => i.stock), backgroundColor: '#c41e3a' }]
        }
    });
}