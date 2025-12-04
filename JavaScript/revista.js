document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const categoria = params.get('cat');
    const titulo = document.getElementById('titulo');
    const contenedor = document.getElementById('grid');

    if (categoria) {
        titulo.innerText = categoria;
        cargarDatos(categoria);
    } else {
        titulo.innerText = "Bienvenido";
        contenedor.innerHTML = "<p style='text-align:center; color:white'>Selecciona una categoría.</p>";
    }
});

async function cargarDatos(categoria) {
    const contenedor = document.getElementById('grid');
    contenedor.innerHTML = '<p style="text-align:center; width:100%; color:white;">Consultando los archivos de Hyrule...</p>';

    try {
        const respuesta = await fetch(`https://zelda.fanapis.com/api/${categoria}?limit=20`);
        const datos = await respuesta.json();
        
        contenedor.innerHTML = '';

        datos.data.forEach(item => {
            crearTarjeta(item);
        });

    } catch (error) {
        console.error(error);
        contenedor.innerHTML = '<p style="text-align:center; color:red">Error de conexión.</p>';
    }
}



function crearTarjeta(item) {
    const contenedor = document.getElementById('grid');
    
   
    const eliminados = JSON.parse(localStorage.getItem('eliminados')) || [];
    if (eliminados.includes(item.id)) {
        return; 
    }

   
    const comentarios = JSON.parse(localStorage.getItem('comentarios')) || {};
    const comentarioGuardado = comentarios[item.id] || ""; 
 
    const div = document.createElement('div');
    div.classList.add('tarjeta');
    div.id = `tarjeta-${item.id}`; 

    const params = new URLSearchParams(window.location.search);
    let categoria = params.get('cat') || 'Zelda';
    const imagenGenerica = `https://placehold.co/400x300/2c3e50/d4af37?text=${categoria.toUpperCase()}`;
    const desc = item.description ? item.description : "Sin descripción disponible.";

    
    div.innerHTML = `
        <img src="${imagenGenerica}" alt="${categoria}">
        <div class="tarjeta-info">
            <h3>${item.name}</h3>
            <p>${desc}</p>
        </div>
        
        <div class="zona-interaccion">
            <textarea id="comentario-${item.id}" class="input-comentario" placeholder="Escribe una nota...">${comentarioGuardado}</textarea>
            
            <div class="acciones">
                <button class="btn-accion btn-guardar" onclick="guardarComentario('${item.id}')">💾 Guardar</button>
                <button class="btn-accion btn-eliminar" onclick="eliminarTarjeta('${item.id}')">🗑️ Borrar</button>
            </div>
        </div>
    `;

    contenedor.appendChild(div);
}


window.guardarComentario = function(id) {
    const texto = document.getElementById(`comentario-${id}`).value;
    
    
    const comentarios = JSON.parse(localStorage.getItem('comentarios')) || {};
    
    
    comentarios[id] = texto;
    
    
    localStorage.setItem('comentarios', JSON.stringify(comentarios));
    
    alert("¡Nota guardada en tu navegador!");
}


window.eliminarTarjeta = function(id) {
    if(!confirm("¿Seguro que quieres eliminar esta tarjeta?")) return;

    
    const eliminados = JSON.parse(localStorage.getItem('eliminados')) || [];
    
    
    eliminados.push(id);
    
    
    localStorage.setItem('eliminados', JSON.stringify(eliminados));
    
    
    const tarjetaVisual = document.getElementById(`tarjeta-${id}`);
    if (tarjetaVisual) {
        tarjetaVisual.remove();
    }
}