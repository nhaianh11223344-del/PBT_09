const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const count = document.getElementById("todoCount");
const clearBtn = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = loadTodos();
let currentFilter = "all";

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
    const raw = localStorage.getItem("todos");
    return raw ? JSON.parse(raw) : [];
}

function createTodoItem(todo) {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");
    li.dataset.id = todo.id;

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = todo.text;

    const actions = document.createElement("div");
    actions.className = "actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.setAttribute("aria-label", "Delete todo");
    deleteBtn.textContent = "x";

    actions.appendChild(deleteBtn);
    li.appendChild(text);
    li.appendChild(actions);

    return li;
}

function renderTodos() {
    list.innerHTML = "";
    const filtered = todos.filter(todo => {
        if (currentFilter === "active") return !todo.completed;
        if (currentFilter === "completed") return todo.completed;
        return true;
    });

    filtered.forEach(todo => list.appendChild(createTodoItem(todo)));
    updateCount();
}

function updateCount() {
    const left = todos.filter(t => !t.completed).length;
    count.textContent = left + (left === 1 ? " item left" : " items left");
}

function addTodo(text) {
    const todo = {
        id: Date.now().toString(),
        text,
        completed: false
    };
    todos.push(todo);
    saveTodos();
    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos();
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

function editTodo(id, newText) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
    );
    saveTodos();
    renderTodos();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    addTodo(value);
    input.value = "";
    input.focus();
});

list.addEventListener("click", (e) => {
    const li = e.target.closest(".todo-item");
    if (!li) return;
    const id = li.dataset.id;

    if (e.target.tagName === "BUTTON") {
        deleteTodo(id);
        return;
    }

    if (e.target.classList.contains("text")) {
        toggleTodo(id);
    }
});

list.addEventListener("dblclick", (e) => {
    const li = e.target.closest(".todo-item");
    if (!li || !e.target.classList.contains("text")) return;
    const id = li.dataset.id;

    const inputEdit = document.createElement("input");
    inputEdit.className = "edit";
    inputEdit.value = e.target.textContent;
    li.replaceChild(inputEdit, e.target);
    inputEdit.focus();

    const save = () => {
        const newText = inputEdit.value.trim();
        if (newText) editTodo(id, newText);
        else deleteTodo(id);
    };

    inputEdit.addEventListener("keydown", (evt) => {
        if (evt.key === "Enter") save();
        if (evt.key === "Escape") renderTodos();
    });

    inputEdit.addEventListener("blur", save);
});

clearBtn.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
});

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTodos();
    });
});

renderTodos();
