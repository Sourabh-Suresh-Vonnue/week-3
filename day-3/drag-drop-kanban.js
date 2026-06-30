let kanbanBoard = document.querySelector('.kanban-board');

let kanbanBoardLocalStorage = localStorage.getItem('kanban');
let dataTasksId = localStorage.getItem('dataTasksId');
if (kanbanBoardLocalStorage != '') {
  kanbanBoard.innerHTML = kanbanBoardLocalStorage;
  kanbanBoard.dataset.largestTaskId = dataTasksId;
}

const kanbanColumns = Array.from(document.getElementsByClassName('kanban-column'));
const taskCards = Array.from(document.getElementsByClassName('task'));
const noOfKabanColumns = kanbanColumns.length;
const addTaskForms = Array.from(document.getElementsByClassName('add-task-form'));
const taskDelBtns = Array.from(document.getElementsByClassName('take-del-btn'));

kanbanColumns.forEach((kanbanColumn) => {
  kanbanColumn.tabIndex = 0;

  kanbanColumn.addEventListener('dragover', (event) => {
    event.preventDefault();
  });

  kanbanColumn.addEventListener('drop', (event) => {
    event.preventDefault();

    const movedTaskId = event.dataTransfer.getData('text/plain');
    const movedTask = document.getElementById(movedTaskId);
    kanbanColumn.children[1].appendChild(movedTask);

    const parentKanbanColumn = event.target.closest('.kanban-column');
    parentKanbanColumn.classList.remove('drop-target');
    localStorage.setItem('kanban', kanbanBoard.innerHTML);
    localStorage.setItem('dataTasksId', kanbanBoard.dataset.largestTaskId);
  });

  kanbanColumn.addEventListener('dragenter', (event) => {
    const parentKanbanColumn = event.target.closest('.kanban-column');
    parentKanbanColumn.classList.add('drop-target');
  });
  kanbanColumn.addEventListener('dragleave', (event) => {
    if (kanbanColumn.contains(event.relatedTarget)) return;
    const parentKanbanColumn = event.target.closest('.kanban-column');
    parentKanbanColumn.classList.remove('drop-target');
  });

  kanbanColumn.addEventListener('keydown', keyBoardMove);
});

taskCards.forEach((taskCard) => {
  taskCard.classList.add('animation-slideIn');
  taskCard.tabIndex = 0;

  taskCard.addEventListener('dragstart', (event) => {
    event.dataTransfer.setData('text/plain', event.target.id);
    event.dataTransfer.effectAllowed = 'move';
  });

  taskCard.addEventListener('keydown', keyBoardMove);
});

let currTask = null;

function keyBoardMove(event) {
  event.stopPropagation();
  let currIndex;
  switch (event.key) {
    case ' ':
      if (taskCards.includes(document.activeElement)) {
        if (!currTask) {
          event.target.classList.toggle('picked-up');
          currTask = event.target;
        } else {
          currTask.classList.toggle('picked-up');
          currTask = event.target;
          event.target.classList.toggle('picked-up');
        }
      } else if (kanbanColumns.includes(document.activeElement)) {
        if (currTask) {
          event.target.children[1].appendChild(currTask);
          currTask.classList.toggle('picked-up');
          localStorage.setItem('kanban', kanbanBoard.innerHTML);
          localStorage.setItem('dataTasksId', kanbanBoard.dataset.largestTaskId);
          currTask = null;
        }
      }
      break;
    case 'ArrowRight':
      currIndex = kanbanColumns.indexOf(event.target.closest('.kanban-column'));
      loopKanbanColumns(currIndex, 'right');
      break;
    case 'ArrowLeft':
      currIndex = kanbanColumns.indexOf(event.target.closest('.kanban-column'));
      loopKanbanColumns(currIndex, 'left');
      break;
  }
}

function loopKanbanColumns(currIndex, direction) {
  if (direction == 'right') {
    const nextIndex = (currIndex + 1) % noOfKabanColumns;
    kanbanColumns[nextIndex].focus();
  } else if (direction == 'left') {
    const prevIndex = (currIndex - 1 + noOfKabanColumns) % noOfKabanColumns;
    kanbanColumns[prevIndex].focus();
  }
}

addTaskForms.forEach((addTaskForm) => {
  addTaskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const task = event.target.querySelector('input').value.trim();
    if (task == '') return;

    const newTask = createNewTaskElement(task);

    const parentKanbanColumn = event.target.closest('.kanban-column');
    parentKanbanColumn.children[1].appendChild(newTask);
    localStorage.setItem('kanban', kanbanBoard.innerHTML);
    localStorage.setItem('dataTasksId', kanbanBoard.dataset.largestTaskId);
  });
});

function createNewTaskElement(task) {
  let newTask = document.createElement('li');
  newTask.classList.add('task');
  newTask.setAttribute('draggable', true);

  const nextTaskId = Number(kanbanBoard.dataset.largestTaskId) + 1;
  newTask.id = 'task' + nextTaskId;
  kanbanBoard.dataset.largestTaskId = nextTaskId;
  newTask.innerHTML = `<span></span>
              <button type="button">&Cross;</button>`;
  newTask.querySelector('span').textContent = task;
  newTask.querySelector('button').addEventListener('click', delTask);
  taskCards.push(newTask);

  newTask.classList.add('animation-slideIn');
  newTask.tabIndex = 0;
  newTask.addEventListener('dragstart', (event) => {
    event.dataTransfer.setData('text/plain', event.target.id);
    event.dataTransfer.effectAllowed = 'move';
  });

  newTask.addEventListener('keydown', keyBoardMove);

  return newTask;
}

taskDelBtns.forEach((taskDelBtn) => {
  taskDelBtn.addEventListener('click', delTask);
});
function delTask(event) {
  const task = event.target.closest('.task');
  task.remove();
  localStorage.setItem('kanban', kanbanBoard.innerHTML);
  localStorage.setItem('dataTasksId', kanbanBoard.dataset.largestTaskId);
}
