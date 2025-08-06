const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const completedCount = document.getElementById('completedCount');
const incompleteCount = document.getElementById('incompleteCount');

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addTask();
});

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');

    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    li.appendChild(checkbox);

    // Task text
    const span = document.createElement('span');
    span.textContent = taskText;
    li.appendChild(span);

    // Checkbox event for completion
    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            span.classList.add('completed');
        } else {
            span.classList.remove('completed');
        }
        updateTaskCount();
    });

    // Remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Delete';
    removeBtn.classList.add('remove-btn');
    removeBtn.addEventListener('click', () => {
        li.remove();
        updateTaskCount();
    });

    li.appendChild(removeBtn);
    taskList.appendChild(li);

    taskInput.value = '';
    updateTaskCount();
}

// Update completed and incomplete tasks
function updateTaskCount() {
    const tasks = taskList.querySelectorAll('li');
    let completed = 0, incomplete = 0;

    tasks.forEach(task => {
        const checkbox = task.querySelector('input[type="checkbox"]');
        if (checkbox.checked) {
            completed++;
        } else {
            incomplete++;
        }
    });

    completedCount.textContent = `Completed: ${completed}`;
    incompleteCount.textContent = `Incomplete: ${incomplete}`;
}
