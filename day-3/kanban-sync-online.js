import { getData, postData, deleteData, patchData } from './kanban-mock-api.js';

let syncQueue = [];

window.addEventListener('online', (event) => {
  while (syncQueue.length > 0) {
    const { operation, task } = syncQueue.shift();
    syncTask(task, operation);
  }
});

export async function syncTask(task, operation) {
  try {
    if (navigator.onLine) {
      switch (operation) {
        case 'get':
          const data = await getData();
          return data;
          break;
        case 'post':
          postData(task);
          break;
        case 'delete':
          deleteData(task.taskId);
          break;
        case 'patch':
          patchData(task.taskId, task.taskUpdates);
          break;
        default:
          break;
      }
    } else {
      syncQueue.push({ operation: operation, task: task });
    }
  } catch (error) {
    console.log(error);
    syncQueue.push({ operation: operation, task: task });
  }
}
