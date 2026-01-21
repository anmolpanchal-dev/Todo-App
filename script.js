let todoList = JSON.parse(localStorage.getItem("todos")) || [];
displayItems();


function addTodo() {
    let task = document.querySelector('#input').value;
    let date = document.querySelector('#date').value;

    if (task === '' || date === '') {
        alert("Fill Both Field");
        return;
    }

    todoList.push({ task, date });

    localStorage.setItem("todos", JSON.stringify(todoList));

    document.querySelector('#input').value = '';
    document.querySelector('#date').value = '';

    displayItems();
}


function displayItems() {
    let display = document.querySelector('#displayTodo');
    display.innerHTML = '';

    for (let i = 0; i < todoList.length; i++) {
        display.innerHTML += `
                <div class="todoRow">
                    <p>${todoList[i].task}</p>
                    <p>${todoList[i].date}</p>
                    <button class="deleteBtn" onclick="deleteTodo(${i})">Delete</button>
                </div>
            `;
    }
}

function deleteTodo(index) {
    todoList.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(todoList));
    displayItems();
}
