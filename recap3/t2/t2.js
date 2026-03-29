// array for todo list
const todoList = [
  {
    id: 1,
    task: 'Learn HTML',
    completed: true,
  },
  {
    id: 2,
    task: 'Learn CSS',
    completed: true,
  },
  {
    id: 3,
    task: 'Learn JS',
    completed: false,
  },
  {
    id: 4,
    task: 'Learn TypeScript',
    completed: false,
  },
  {
    id: 5,
    task: 'Learn React',
    completed: false,
  },
];

// add your code here
// 1. Etsitään listaelementti sivulta
const ulElementti = document.querySelector('ul');

// 2. Käydään läpi tehtävälista
for (let todo of todoList) {
    // 3. Luodaan uudet elementit "tyhjästä"
    const li = document.createElement('li');
    const input = document.createElement('input');
    const label = document.createElement('label');

    // 4. Asetetaan input-kentän (checkbox) tiedot
    input.type = 'checkbox';
    input.id = todo.id;
    if (todo.completed) {
        input.checked = true;
    }

    // 5. Asetetaan labelin tiedot (huom: htmlFor JavaScriptissä)
    label.htmlFor = todo.id;
    label.textContent = todo.task;

    // 6. Rakennetaan rakenne: li -> sisältää -> input ja label
    li.appendChild(input);
    li.appendChild(label);

    // 7. Lisätään valmis li-paketti sivun listaan
    ulElementti.appendChild(li);
}
