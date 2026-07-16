export async function getData() {
  let responce = await fetch('http://localhost:3000/todoList');
  let data = await responce.json();
  return data;
}

export async function postData(task) {
  let responce = await fetch(`http://localhost:3000/todoList`, {
    method: 'POST',
    headers: { 'Content-type': 'application/json' },
    body: JSON.stringify(task),
  });
  let data = await responce.json();
  console.log('POST success');
  console.log(data);
}

export async function deleteData(id) {
  let responce = await fetch(`http://localhost:3000/todoList/${id}`, { method: 'DELETE' });
  console.log(responce);
  console.log('DELETE success');
}

export async function patchData(id, taskUpdates) {
  let responce = await fetch(`http://localhost:3000/todoList/${id}`, {
    method: 'PATCH',
    headers: { 'Content-type': 'application/json' },
    body: JSON.stringify(taskUpdates),
  });
}
