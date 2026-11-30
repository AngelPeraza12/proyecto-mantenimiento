JavaScript
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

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
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = '';
});