const menu = {
    hotdogs: [
        { id: "hd_normal", nombre: "Normal", precio: 40, desc: "Aderezos, salchicha, tomate, cebolla, aguacate, queso rayado y cebolla guisada.", permitePapas: true, ingredientes: ["Cebolla", "Tomate", "Aderezos", "Aguacate", "Queso Rayado", "Cebolla guisada"]},
        { id: "hd_especial", nombre: "Especial", precio: 50, desc: "Aderezos, Jamón y queso gratinado, salchicha, tomate, aguacate, cebolla, queso rayado y cebolla guisada.", permitePapas: true, ingredientes: ["Cebolla", "Tomate", "Aderezos", "Aguacate", "Queso Rayado", "Cebolla guisada", "Jamón y queso gratinado"]},
        { id: "hd_doble", nombre: "Doble", precio: 50, desc: "Aderezos, Doble salchicha, tomate, cebolla, aguacate, queso rayado y cebolla guisada.", permitePapas: true, ingredientes: ["Cebolla", "Tomate", "Aderezos", "Aguacate", "Queso Rayado", "Cebolla guisada"] },
        { id: "hd_embarazado", nombre: "Embarazado", precio: 55, desc: "Aderezos, Salchicha para azar y salchicha normal, tomate, cebolla, aguacate, queso rayado y cebolla guisada.", permitePapas: true, ingredientes: ["Cebolla", "Tomate", "Aderezos", "Aguacate", "Queso Rayado", "Cebolla guisada"] },
        { id: "hd_chilidogo", nombre: "Chilidogo", precio: 55, desc: "Aderezos, Chile Anaheim con queso gratinado envuelto en tocino, salchicha, tomate, cebolla, aguacate, queso rayado y cebolla guisada.", permitePapas: true, ingredientes: ["Cebolla", "Tomate", "Aderezos", "Aguacate", "Queso Rayado", "Cebolla guisada"] },
        { id: "hd_3quesos", nombre: "3 Quesos", precio: 55, desc: "Aderezos, Doble jamón con queso americano, queso crema, queso amarillo, salchicha, tomate, cebolla, aguacate, queso rayado y cebolla guisada.", permitePapas: true, ingredientes: ["Cebolla", "Tomate", "Aderezos", "Aguacate", "Queso Rayado", "Cebolla guisada", "Queso amarillo"] }
    ],
    hamburguesas: [
        { id: "hb_clas",  nombre: "Clasica", precio: 80, desc: "Con carne, queso americano, lechuga, tomate, cebolla, guacamole, mayonesa, ya incluye papas.", permitePapas: false, ingredientes: ["Cebolla", "Tomate", "Guacamole", "Mayonesa", "Lechuga"] },
        { id: "hb_tronco", nombre: "Troncoburger", precio: 100, desc: "¡NUEVA! Doble carne, queso americano, tocino, jamón, queso amarillo, cebolla caramelizada, aguacate, mayonesa, ya incluye papas.", permitePapas: false, ingredientes: ["Cebolla caramelizada", "Tomate" , "Aguacate", "Queso Amarillo", "Mayonesa"] },
        { id: "hb_mexab", nombre: "MexaBurger", precio: 120, desc: "Doble carne, queso americano, tocino, jamón, queso amarillo, cebolla caramelizada, aguacate, mayonesa, ya incluye papas.", permitePapas: false, ingredientes: ["Cebolla caramelizada", "Aguacate", "Mayonesa", "Queso amarillo"] }
    ],
    salchipapas: [
        { id: "sp_normal", nombre: "Normales", precio: 55, desc: "Orden de papas, dos salchichas, aguacate, aderezos, queso rayado y cebolla guisada.", permitePapas: false },
        { id: "sp_chicas", nombre: "Chicas", precio: 30, desc: "1/2 orden de papas, una salchicha, aguacate, aderezos, queso rayado y cebolla guisada.", permitePapas: false },
        { id: "sp_sentinela", nombre: "Sentinela", precio: 130, desc: "1.5 orden de papas, 2 jamones con queso amarillo, 2 salchichas normales, 1 salchicha embarazada, 1 chile anaheim con queso gratinado envuelto en tocino, aguacate, aderezo, queso rayado y cebolla gratinada.", permitePapas: false }
    ],
    bebidas: [
        { id: "b_pina", nombre: "Agua de Piña (1L)", precio: 30, desc: "Agua natural fresca.", permitePapas: false },
        { id: "b_refresco", nombre: "Refrescos (600ml)", precio: 25, desc: "Variedad de sabores.", permitePapas: false }
    ],
    otros: [
        { id: "o_preparada", nombre: "Salchicha Preparada", precio: 20, desc: "Aderezos, aguacate, queso rayado y cebolla.", permitePapas: false },
        { id: "o_sola", nombre: "Salchicha Sola", precio: 10, desc: "Salchicha sencilla.", permitePapas: false },
        { id: "o_papas", nombre: "Orden de Papas", precio: 30, desc: "Porción individual de papas fritas.", permitePapas: false }
    ]
};

// --- VARIABLES GLOBALES ---
let carrito = [];
let productoSeleccionado = null;
let categoriaSeleccionada = null;

// --- LÓGICA DE NAVEGACIÓN Y PERSISTENCIA ---

window.onload = function() {
    const categoriaEnUrl = window.location.hash.replace('#', '');
    
    if (categoriaEnUrl && menu[categoriaEnUrl]) {
        mostrarDetalle(categoriaEnUrl, false); 
        document.getElementById('footer-contacto').classList.add('hidden');
    }
    actualizarBotonesFlotantes();
};

function mostrarDetalle(categoria, actualizarHash = true) {
    document.getElementById('vista-categorias').classList.add('hidden');
    document.getElementById('vista-detalle').classList.remove('hidden');
    document.getElementById('titulo-categoria').innerText = categoria.toUpperCase();
    document.getElementById('footer-contacto').classList.add('hidden');

    if (actualizarHash) {
        window.location.hash = categoria;
    }

    const lista = document.getElementById('lista-productos');
    lista.innerHTML = ""; 

    menu[categoria].forEach(item => {
        const requierePersonalizar = item.permitePapas || (item.ingredientes && item.ingredientes.length > 0);
        
        const accionBoton = requierePersonalizar 
            ? `abrirModalPersonalizar('${categoria}', '${item.id}')`
            : `agregarDirectoAlCarrito('${categoria}', '${item.id}')`;

        const textoBoton = requierePersonalizar ? "⚙️ Personalizar y Agregar" : "➕ Agregar al Pedido";

        lista.innerHTML += `
            <div class="producto-card">
                <h3>${item.nombre}</h3>
                <p>${item.desc}</p>
                <span style="color: green; font-weight: bold; display: block; margin-bottom: 10px;">$${item.precio}.00</span>
                <button class="btn-agregar" onclick="${accionBoton}">${textoBoton}</button>
            </div>
        `;
    });

    actualizarBotonesFlotantes();
    window.scrollTo(0, 0);
}

function mostrarCategorias() {
    document.getElementById('vista-categorias').classList.remove('hidden');
    document.getElementById('vista-detalle').classList.add('hidden');
    document.getElementById('footer-contacto').classList.remove('hidden');
    window.location.hash = '';
    actualizarBotonesFlotantes();
}

// --- LÓGICA DEL MODAL DE PERSONALIZACIÓN ---

function abrirModalPersonalizar(categoria, idProducto) {
    categoriaSeleccionada = categoria;
    productoSeleccionado = menu[categoria].find(item => item.id === idProducto);

    document.getElementById('modal-titulo-producto').innerText = `Personalizar ${productoSeleccionado.nombre}`;
    
    const papasContainer = document.getElementById('modal-opcion-papas-container');
    if (productoSeleccionado.permitePapas) {
        papasContainer.innerHTML = `
            <div class="papas-option">
                <label><input type="checkbox" id="modal-papas-check"> 🍟 Agregar papas (+$10)</label>
            </div>`;
    } else {
        papasContainer.innerHTML = '';
    }

    const listaIng = document.getElementById('modal-lista-ingredientes');
    listaIng.innerHTML = '';

    if (productoSeleccionado.ingredientes) {
        productoSeleccionado.ingredientes.forEach(ing => {
            listaIng.innerHTML += `
                <label class="ingrediente-item">
                    <input type="checkbox" class="check-ingrediente" data-ing="${ing}" checked>
                    Con ${ing}
                </label>
            `;
        });
    }

    document.getElementById('btn-confirmar-agregar').onclick = confirmarAgregarModal;
    document.getElementById('modal-personalizar').classList.remove('hidden');
}

function cerrarModal(idModal = 'modal-personalizar') {
    document.getElementById(idModal).classList.add('hidden');
}

function confirmarAgregarModal() {
    const checkPapas = document.getElementById('modal-papas-check');
    const llevaPapas = checkPapas ? checkPapas.checked : false;

    let precioFinal = productoSeleccionado.precio;
    let nombreFinal = productoSeleccionado.nombre;

    if (llevaPapas) {
        precioFinal += 10;
        nombreFinal += " (Con Papas)";
    }

    const checksIng = document.querySelectorAll('.check-ingrediente');
    let excluidos = [];
    checksIng.forEach(chk => {
        if (!chk.checked) {
            excluidos.push(chk.getAttribute('data-ing'));
        }
    });

    let detalleNotas = "";
    if (excluidos.length > 0) {
        detalleNotas = `Sin: ${excluidos.join(', ')}`;
    }

    carrito.push({
        nombre: nombreFinal,
        precio: precioFinal,
        notas: detalleNotas
    });

    alert(`¡${nombreFinal} agregado al pedido!`);
    cerrarModal('modal-personalizar');
    actualizarBotonesFlotantes();
}

function agregarDirectoAlCarrito(categoria, idProducto) {
    const producto = menu[categoria].find(item => item.id === idProducto);
    carrito.push({
        nombre: producto.nombre,
        precio: producto.precio,
        notas: ""
    });

    alert(`¡${producto.nombre} agregado con éxito!`);
    actualizarBotonesFlotantes();
}

// --- CHECKOUT, RESUMEN Y GESTIÓN DE PEDIDO ---

function abrirModalCheckout() {
    renderizarResumenCarrito();
    document.getElementById('modal-checkout').classList.remove('hidden');
}

function renderizarResumenCarrito() {
    const contenedor = document.getElementById('resumen-carrito');
    if (!contenedor) return;

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p style='color: #888; font-size: 0.9rem;'>No hay productos en el carrito.</p>";
        return;
    }

    let html = "<ul style='list-style: none; padding: 0; margin: 0;'>";
    let total = 0;

    carrito.forEach((item, index) => {
        html += `
            <li style='display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px dashed #ddd;'>
                <div>
                    <strong>${item.nombre}</strong> - $${item.precio}.00
                    ${item.notas ? `<br><small style='color: #e67e22;'>⚠️ ${item.notas}</small>` : ''}
                </div>
                <button onclick="eliminarDelCarrito(${index})" style='background:none; border:none; color:red; cursor:pointer; font-size:1rem;'>❌</button>
            </li>
        `;
        total += item.precio;
    });

    html += `</ul><div style='text-align: right; font-weight: bold; margin-top: 10px; font-size: 1.1rem; color: #27ae60;'>Total: $${total}.00</div>`;
    contenedor.innerHTML = html;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    renderizarResumenCarrito();
    actualizarBotonesFlotantes();
    if (carrito.length === 0) {
        cerrarModal('modal-checkout');
    }
}

function vaciarCarrito() {
    if (confirm("¿Estás seguro de que deseas cancelar y vaciar todo tu pedido?")) {
        carrito = [];
        actualizarBotonesFlotantes();
        cerrarModal('modal-checkout');
        alert("Pedido cancelado y carrito vaciado.");
    }
}

function evaluarTipoEntrega() {
    const tipo = document.getElementById('tipo-entrega').value;
    const secDom = document.getElementById('sec-domicilio');
    if (tipo === 'sucursal') {
        secDom.classList.add('hidden');
    } else {
        secDom.classList.remove('hidden');
    }
}

function actualizarBotonesFlotantes() {
    const btnWhatsAppGlobal = document.getElementById('btn-enviar-pedido');
    const cantItems = document.getElementById('cant-items');
    if (!btnWhatsAppGlobal) return;

    if (cantItems) cantItems.innerText = carrito.length;

    const enInicio = !document.getElementById('vista-categorias').classList.contains('hidden');
    
    if (carrito.length > 0 && enInicio) {
        btnWhatsAppGlobal.classList.remove('hidden');
    } else {
        btnWhatsAppGlobal.classList.add('hidden');
    }
}

function enviarPedidoWhatsApp() {
    if (carrito.length === 0) return;

    const nombre = document.getElementById('cliente-nombre').value.trim();
    const tipoEntrega = document.getElementById('tipo-entrega').value;
    const direccion = document.getElementById('cliente-direccion').value.trim();
    const referencia = document.getElementById('cliente-referencia').value.trim();
    const metodoPago = document.getElementById('metodo-pago').value;

    if (!nombre) {
        alert("Por favor, ingresa tu nombre completo.");
        return;
    }

    if (tipoEntrega === 'domicilio' && !direccion) {
        alert("Por favor, ingresa tu dirección para la entrega.");
        return;
    }

    let mensaje = "¡Hola, Hot Dogs El Tronco! Me gustaría realizar un pedido:\n\n";
    mensaje += "📋 *DETALLE DEL PEDIDO:*\n";
    mensaje += "------------------------------------------\n";
    
    let total = 0;
    carrito.forEach(item => {
        mensaje += `• ${item.nombre} - $${item.precio}.00\n`;
        if (item.notas) {
            mensaje += `   └ ⚠️ *${item.notas}*\n`;
        }
        total += item.precio;
    });
    
    mensaje += "------------------------------------------\n";
    mensaje += `💰 *TOTAL A PAGAR: $${total}.00*\n\n`;

    mensaje += "📍 *DATOS DE ENTREGA:*\n";
    mensaje += `• *Cliente:* ${nombre}\n`;
    mensaje += `• *Entrega:* ${tipoEntrega === 'domicilio' ? '🛵 A Domicilio' : '🏃 Recoge en Sucursal'}\n`;

    if (tipoEntrega === 'domicilio') {
        mensaje += `• *Dirección:* ${direccion}\n`;
        if (referencia) mensaje += `• *Referencias:* ${referencia}\n`;
    }

    mensaje += `• *Método de Pago:* ${metodoPago}\n`;

    const urlWhatsapp = `https://wa.me/526871990088?text=${encodeURIComponent(mensaje)}`;
    window.open(urlWhatsapp, '_blank');
}