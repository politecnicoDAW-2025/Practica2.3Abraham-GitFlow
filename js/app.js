// Sistema de gestión de tareas - v1.0.0
// C1-BaseProyecto

"Inicializando desarrollo"
"Fallos corregidos"

const employees = [
    { id: 1, name: "Juan Pérez", tasks: [] },
    { id: 2, name: "María García", tasks: [] }
];

"Estableciendo funciones básicas"
function displayEmployees() {
    const container = document.getElementById('employee-list');
    container.innerHTML = employees.map(emp => 
        `<div class="employee">
            <h3>${emp.name}</h3>
            <p>Tareas: ${emp.tasks.length}</p>
        </div>`
    ).join('');
}

window.onload = displayEmployees;