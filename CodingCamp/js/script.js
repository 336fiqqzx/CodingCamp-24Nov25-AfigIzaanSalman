const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const priorityInput = document.getElementById('priorityInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const filterBtns = document.querySelectorAll('.filter-btn');
const emptyMsg = document.getElementById('empty-msg');

document.addEventListener('DOMContentLoaded', getTodos);
addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click', deleteCheck);
filterBtns.forEach(btn => btn.addEventListener('click', handleFilterClick));


function addTodo(event) {
    event.preventDefault();

    if (taskInput.value === '' || dateInput.value === '') {
        alert("Mohon isi nama tugas dan tanggalnya!");
        return;
    }

    const todoObject = {
        id: Date.now(),
        text: taskInput.value,
        date: dateInput.value,
        priority: priorityInput.value,
        completed: false
    };

    saveLocalTodos(todoObject);
    createTodoElement(todoObject);

    taskInput.value = '';
    dateInput.value = '';

    const pendingBtn = document.querySelector('.filter-btn[data-filter="pending"]');
    pendingBtn.click(); 
}

function createTodoElement(todo) {
    emptyMsg.style.display = 'none';

    const todoDiv = document.createElement('div');
    todoDiv.classList.add('todo-item');
    todoDiv.classList.add(`priority-${todo.priority}`);
    
    todoDiv.setAttribute('data-id', todo.id); 

    if (todo.completed) {
        todoDiv.classList.add('completed');
    }

    const formattedDate = new Date(todo.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    
    todoDiv.innerHTML = `
        <div class="todo-info">
            <li class="todo-item-text">${todo.text}</li>
            <small class="todo-date">📅 ${formattedDate} | Prioritas: ${todo.priority.toUpperCase()}</small>
        </div>
        <div class="todo-actions">
            <button class="check-btn"><i class="fas fa-check"></i>✔</button>
            <button class="delete-btn"><i class="fas fa-trash"></i>🗑</button>
        </div>
    `;

    todoList.appendChild(todoDiv);
}


function deleteCheck(e) {
    const item = e.target;
    
    const deleteBtn = item.closest('.delete-btn');
    const checkBtn = item.closest('.check-btn');

    if (deleteBtn) {
        const todoDiv = deleteBtn.closest('.todo-item'); 
        const todoId = todoDiv.getAttribute('data-id');

        removeLocalTodos(todoId);

        todoDiv.classList.add('fall');

        todoDiv.addEventListener('transitionend', function() {
            todoDiv.remove();
            checkEmpty();
        });
    }

    if (checkBtn) {
        const todoDiv = checkBtn.closest('.todo-item');
        const todoId = todoDiv.getAttribute('data-id');

        todoDiv.classList.toggle('completed');
        updateLocalTodosStatus(todoId);
        
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        filterTodo(activeFilter);
    }
}

function handleFilterClick(e) {
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    const filterValue = e.target.getAttribute('data-filter');
    filterTodo(filterValue);
}

function filterTodo(filterValue) {
    const todos = todoList.children; 
    let hasVisibleItems = false;

    for (let i = 0; i < todos.length; i++) {
        const todo = todos[i];
        if (todo.id === "empty-msg") continue;

        switch (filterValue) {
            case "all":
                todo.style.display = "flex";
                hasVisibleItems = true;
                break;
            case "completed":
                if (todo.classList.contains('completed')) {
                    todo.style.display = "flex";
                    hasVisibleItems = true;
                } else {
                    todo.style.display = "none";
                }
                break;
            case "pending":
                if (!todo.classList.contains('completed')) {
                    todo.style.display = "flex";
                    hasVisibleItems = true;
                } else {
                    todo.style.display = "none";
                }
                break;
        }
    }
    

}

function checkEmpty() {
    const todos = JSON.parse(localStorage.getItem('todos'));
    if (!todos || todos.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
    }
}


function saveLocalTodos(todo) {
    let todos;
    if (localStorage.getItem('todos') === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));
    }
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

function getTodos() {
    let todos;
    if (localStorage.getItem('todos') === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));
    }

    if(todos.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
        todos.forEach(function(todo) {
            createTodoElement(todo);
        });
    }
    
}

function removeLocalTodos(id) {
    let todos = JSON.parse(localStorage.getItem('todos'));
    
    const filteredTodos = todos.filter(t => t.id != id);
    localStorage.setItem('todos', JSON.stringify(filteredTodos));
}

function updateLocalTodosStatus(id) {
    let todos = JSON.parse(localStorage.getItem('todos'));
    
    todos.forEach(todo => {
        if(todo.id == id) { 
            todo.completed = !todo.completed;
        }
    });
    localStorage.setItem('todos', JSON.stringify(todos));
}
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    
    const clockElement = document.getElementById('realtime-clock');
    if(clockElement) {
        clockElement.innerText = `${hours}:${minutes}:${seconds}`;
    }

    
    const greetingElement = document.getElementById('greeting');
    if(greetingElement) {
        const jam = now.getHours();
        let sapaan = '';
        if (jam >= 4 && jam < 11) sapaan = "Selamat Pagi! ☕";
        else if (jam >= 11 && jam < 15) sapaan = "Selamat Siang! ☀️";
        else if (jam >= 15 && jam < 18) sapaan = "Selamat Sore! 🌥️";
        else sapaan = "Selamat Malam! 🌙";
        greetingElement.innerText = sapaan;
    }
}

function generateQuote() {
    const quotes = [
        "Kerjain sekarang, biar nanti bisa tidur nyenyak.",
        "Ingat, deadline makin dekat makin nekat!",
        "Coding itu 1% ngetik, 99% nyari error di Google.",
        "Rebahan itu enak, tapi sukses lebih enak.",
        "Jangan lupa minum air putih, jangan minum janji manis.",
        "Satu tugas selesai = satu langkah menuju kebebasan.",
        "Error adalah cara komputer bilang 'Coba lagi bro'.",
        "Semangat!, kelar tugas bisa pushrank"
    ];

    const quoteElement = document.getElementById('quote');
    if(quoteElement) {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteElement.innerText = `"${quotes[randomIndex]}"`;
    }
}


setInterval(updateClock, 1000); 
updateClock(); 
generateQuote(); 