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
// 1. Etsitään sivulta <ul>-elementti, johon tehtävät lisätään
const ulElementti = document.querySelector('ul');

// 2. Käydään läpi jokainen tehtävä todoList-taulukossa
for (let todo of todoList) {
    // 3. Määritetään, onko rasti ruudussa (checked) vai ei
    let isChecked = todo.completed ? "checked" : "";

    // 4. Rakennetaan yhden listakohdan HTML-rakenne ohjeen mukaisesti
    let htmlPätkä = `
        <li>
            <input type="checkbox" id="${todo.id}" ${isChecked}>
            <label for="${todo.id}">${todo.task}</label>
        </li>
    `;

    // 5. Lisätään valmis HTML-pätkä <ul>-elementin loppuun
    ulElementti.insertAdjacentHTML('beforeend', htmlPätkä);
}
