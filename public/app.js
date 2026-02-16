const apiUrl = '/api/personas';

// Obtener y mostrar personas
async function cargarPersonas() {
    const res = await fetch(apiUrl);
    const personas = await res.json();
    const lista = document.getElementById('personas-list');
    lista.innerHTML = '';
    personas.forEach(persona => {
        lista.innerHTML += `
            <div class="persona">
                <strong>${persona.nombre}</strong> (${persona.edad} años) - ${persona.email}
                <button onclick="eliminarPersona('${persona._id}')">Eliminar</button>
            </div>
        `;
    });
}

// Agregar persona
const form = document.getElementById('persona-form');
form.addEventListener('submit', async e => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value;
    const edad = document.getElementById('edad').value;
    const email = document.getElementById('email').value;
    await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, edad, email })
    });
    form.reset();
    cargarPersonas();
});

// Eliminar persona
async function eliminarPersona(id) {
    await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
    cargarPersonas();
}

// Inicializar
cargarPersonas();
