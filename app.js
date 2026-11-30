const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const counter = document.getElementById('counter');

// HU-05: Función para actualizar contador
function actualizarContador() {
    counter.textContent = `Total de tareas: ${taskList.children.length}`;
}

addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    
    // HU-03: Validación de campo vacío
    if (text === '') {
        alert('Por favor escribe una tarea');
        return;
    }

    const li = document.createElement('li');
    li.textContent = text;

    // HU-02: Marcar como completada
    li.addEventListener('click', () => {
        li.classList.toggle('completada');
    });

    // HU-01: Botón eliminar
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.className = 'btn-eliminar';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        li.remove();
        actualizarContador();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = '';
    actualizarContador();
});

// HU-04: Agregar con tecla Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});