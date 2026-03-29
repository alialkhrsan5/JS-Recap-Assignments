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
// Etsitään tarvittavat HTML-elementit
const ul = document.querySelector('ul');
const addBtn = document.querySelector('.add-btn');
const modal = document.querySelector('dialog');
const form = document.querySelector('form');

// Funktio, joka päivittää listan näkymän
function renderList() {
  // Tyhjennetään lista ensin, ettei tule tuplia
  ul.innerHTML = '';

  todoList.forEach((todo) => {
    const li = document.createElement('li');

    // Luodaan checkbox
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.id = 'todo-' + todo.id;
    cb.checked = todo.completed;

    // Päivitetään array, kun checkboxia klikataan
    cb.addEventListener('change', () => {
      todo.completed = cb.checked;
      console.log('Päivitetty todoList:', todoList);
    });

    const label = document.createElement('label');
    label.htmlFor = 'todo-' + todo.id;
    label.textContent = todo.task;

    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '&#10006;'; // Rasti-symboli
    deleteBtn.className = 'delete-btn';

    deleteBtn.addEventListener('click', () => {
      // Etsitään tehtävän indeksi taulukosta ja poistetaan se
      const index = todoList.indexOf(todo);
      todoList.splice(index, 1);

      // Poistetaan elementti DOM:ista
      ul.removeChild(li);
      console.log('todoList poiston jälkeen:', todoList);
    });

    // Kootaan li-elementti
    li.appendChild(cb);
    li.appendChild(label);
    li.appendChild(deleteBtn);
    ul.appendChild(li);
  });
}

addBtn.addEventListener('click', () => {
  modal.showModal(); // Avataan HTML5 <dialog>
});

// Lomakkeen käsittely
form.addEventListener('submit', (evt) => {
  evt.preventDefault(); // Estetään sivun latautuminen
  const input = document.querySelector('input[name="task"]');

  // Luodaan uusi objekti
  const newTodo = {
    id: todoList.length > 0 ? todoList[todoList.length - 1].id + 1 : 1,
    task: input.value,
    completed: false,
  };

  // Lisätään taulukkoon ja lokitetaan
  todoList.push(newTodo);
  console.log('Uusi tehtävä lisätty:', todoList);

  // Päivitetään näyttö ja suljetaan modaali
  renderList();
  modal.close();
  form.reset();
});

// Käynnistetään listan piirto ensimmäisen kerran
renderList();
