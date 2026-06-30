let kanbanBoard = document.querySelector('.kanban-board');

let kanbanBoardLocalStorage = localStorage.getItem('kanban');
if (kanbanBoardLocalStorage != '') {
  kanbanBoard.innerHTML = kanbanBoardLocalStorage;
}

const kanbanColumns = Array.from(document.getElementsByClassName('kanban-column'));
const taskCards = Array.from(document.getElementsByClassName('task'));
const noOfKabanColumns = kanbanColumns.length;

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
        }
      } else if (kanbanColumns.includes(document.activeElement)) {
        if (currTask) {
          event.target.children[1].appendChild(currTask);
          currTask.classList.toggle('picked-up');
          localStorage.setItem('kanban', kanbanBoard.innerHTML);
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
