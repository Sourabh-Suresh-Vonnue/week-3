const toDoList = document.getElementById('to-do-list');

function addTask(task) {
  let newTask = document.createElement('li');
  newTask.className = 'task-item';

  newTask.innerHTML = `<input type="checkbox" /><span></span>
          <button class="del-btn" type="button">&#128473;</button>
          <button class="edit-btn" type="button">&#128393;</button>`;

  toDoList.appendChild(newTask);

  let textArea = newTask.querySelector('span');
  textArea.textContent = task;
}

const taskForm = document.getElementById('add-task');
taskForm.addEventListener('submit', function (event) {
  event.preventDefault();
  let task = document.getElementById('task-ip').value;
  addTask(task);
});

toDoList.addEventListener('click', (event) => {
  // mark complete
  const checkbox = event.target.closest('input');
  if (checkbox) {
    const taskArea = checkbox.nextElementSibling;
    taskArea.style.textDecoration = checkbox.checked ? 'line-through' : 'none';
    return;
  }

  // remove task
  const delBtn = event.target.closest('.del-btn');
  if (delBtn) {
    const task = delBtn.closest('.task-item');
    task.remove();
    return;
  }

  // edit task
  const editBtn = event.target.closest('.edit-btn');
  if (editBtn) {
    const taskArea = editBtn.closest('.task-item').querySelector('span');
    taskArea.setAttribute('contenteditable', true);
    taskArea.focus();

    taskArea.addEventListener('blur', () => {
      taskArea.setAttribute('contenteditable', false);
    });
  }
});
