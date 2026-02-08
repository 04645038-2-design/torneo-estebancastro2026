// Estado de la aplicación
let isAdmin = false;
let teams = [
    { id: 1, name: 'Real Madrid' },
    { id: 2, name: 'FC Barcelona' }
];
let matches = [];

// Inicialización de Iconos
lucide.createIcons();

// Navegación entre pestañas
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
    document.getElementById(`tab-${tabId}`).classList.remove('hidden');
    
    // Actualizar botones activos
    document.querySelectorAll('.nav-links button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-${tabId}`)?.classList.add('active');
}

// Gestión de Acceso
function toggleAdminModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.toggle('hidden');
}

function attemptLogin() {
    const pass = document.getElementById('admin-password').value;
    if (pass === '123472026') {
        isAdmin = true;
        document.getElementById('admin-only-nav').classList.remove('hidden');
        document.getElementById('admin-toggle-btn').innerHTML = `<i data-lucide="unlock"></i> Salir Admin`;
        toggleAdminModal();
        lucide.createIcons();
        alert("Modo Administrador Activo");
    } else {
        alert("Clave incorrecta");
    }
}

// Cálculo de Tabla de Posiciones (Equivalente al useMemo de React)
function updateStandings() {
    const tableBody = document.querySelector('#standings-table tbody');
    tableBody.innerHTML = '';

    // Lógica simplificada de ordenamiento
    teams.forEach((team, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td class="font-bold">${team.name}</td>
                <td>0</td><td>0</td><td>0</td><td>0</td>
                <td class="pts-cell">0</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Ejecutar al cargar
updateStandings();