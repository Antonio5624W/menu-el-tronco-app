const menu = {
    hotdogs: [
        { nombre: "Normal", precio: 40, desc: "Sencillo o $50 con papas. Aderezos, salchicha, tomate, cebolla, aguacate, queso rayado y cebolla guisada." },
        { nombre: "Especial", precio: 50, desc: "Sencillo o $60 con papas.Aderezos, Jamón y queso gratinado, salchicha,tomate, aguacate, cebolla, queso rayado y cebolla guisada." },
        { nombre: "Doble", precio: 50, desc: "Sencillo o $60 con papas. Aderezos, Doble salchicha, tomate, cebolla, aguacate, queso rayado y cebolla guisada" },
        { nombre: "Embarazado", precio: 55, desc: "Sencillo o $65 con papas. Aderezos, Salchicha para azar y salchicha normal, tomate, cebolla, aguacate, queso rayado y cebolla guisada." },
        { nombre: "Chilidogo", precio: 55, desc: "Sencillo o $65 con papas. Aderezos, Chile Anaheim con queso gratinado envuelto en tocino, salchicha, tomate, cebolla, aguacate, queso rayado y cebolla guisada." },
        { nombre: "3 Quesos", precio: 55, desc: "Sencillo o $65 con papas. Aderezos, Doble jamón con queso americano, queso crema, queso amarillo, salchicha, tomate, cebolla, aguacate, queso rayado y cebolla guisada." }
    ],
    hamburguesas: [
        { nombre: "Troncoburger", precio: 100, desc: "¡NUEVA! Doble carne, queso americano, tocino, jamón,queso amarillo, cebolla caramelizada, aguacate y mayonesa" }
    ],
    salchipapas: [
        { nombre: "Normales", precio: 55, desc: "Orden de papas, dos salchichas, aguacate, aderezos, queso rayado y cebolla guisada." },
        { nombre: "Chicas", precio: 30, desc: "1/2 orden de papas, una salchicha, aguacate, aderezos, queso rayado y cebolla guisada." },
        { nombre: "Sentinela", precio: 130, desc: "1.5 orden de papas, 2 jamones con queso amarillo, 2 salchichas normales, 1 salchicha embarazada, 1 chile anaheim con queso gratinado envuelto en tocino, aguacate, aderezo, queso rayado y cebolla gratinada" }
    ],
    bebidas: [
        { nombre: "Agua de Piña (1L)", precio: 30, desc: "Agua natural fresca." },
        { nombre: "Refrescos (600ml)", precio: 25, desc: "Variedad de sabores." }
    ],
    otros: [
        { nombre: "Salchicha Preparada", precio: 20, desc: "Aderezos, aguacate, queso rayado y cebolla." },
        { nombre: "Salchicha Sola", precio: 10, desc: "Salchicha sencilla." },
        { nombre: "Orden de Papas", precio: 30, desc: "Porción individual de papas fritas." }
    ]
};

// --- LÓGICA DE NAVEGACIÓN Y PERSISTENCIA ---

// Ejecutar cuando la página termine de cargar
window.onload = function() {
    // Leemos el "hash" de la URL (ej: #hamburguesas)
    const categoriaEnUrl = window.location.hash.replace('#', '');
    
    // Si hay una categoría válida en la URL, la mostramos de inmediato
    if (categoriaEnUrl && menu[categoriaEnUrl]) {
        mostrarDetalle(categoriaEnUrl, false); 
        document.getElementById('footer-contacto').classList.add('hidden');
    }
};

function mostrarDetalle(categoria, actualizarHash = true) {
    document.getElementById('vista-categorias').classList.add('hidden');
    document.getElementById('vista-detalle').classList.remove('hidden');
    document.getElementById('titulo-categoria').innerText = categoria.toUpperCase();
    document.getElementById('footer-contacto').classList.add('hidden');

    // Si queremos que el navegador recuerde esta posición al refrescar
    if (actualizarHash) {
        window.location.hash = categoria;
    }

    const lista = document.getElementById('lista-productos');
    lista.innerHTML = ""; 

    menu[categoria].forEach(item => {
        lista.innerHTML += `
            <div class="producto-card">
                <h3>${item.nombre}</h3>
                <p>${item.desc}</p>
                <span style="color: green; font-weight: bold;">$${item.precio}.00</span>
                <a href="tel:+526871990088" class="btn-llamar">📞 Pedir ahora</a>
            </div>
        `;
    });

    // Subir el scroll automáticamente para que el usuario vea el inicio de la lista
    window.scrollTo(0, 0);
}

function mostrarCategorias() {
    document.getElementById('vista-categorias').classList.remove('hidden');
    document.getElementById('vista-detalle').classList.add('hidden');
    document.getElementById('footer-contacto').classList.remove('hidden');
    // Al regresar al menú principal, limpiamos la URL
    window.location.hash = '';
}