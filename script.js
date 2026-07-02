const SERVER_URL = "http://localhost:8080";

// =====================
// LOGIN
// =====================
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Login Failed");
        }
        return response.json();
    })
    .then(data => {
        localStorage.setItem("token", data.token);
        window.location.href = "todos.html";
    })
    .catch(error => {
        alert(error.message);
    });
}

// =====================
// REGISTER
// =====================
function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    })
    .then(response => {
        if (response.ok) {
            alert("Registration Successful. Please Login!");
            window.location.href = "login.html";
        } else {
            throw new Error("Registration Failed");
        }
    })
    .catch(error => {
        alert(error.message);
    });
}

// =====================
// CREATE TODO CARD
// =====================
function createTodoCard(todo) {
    const card = document.createElement("div");
    card.className = "todo-card";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;

    const span = document.createElement("span");
    span.textContent = todo.title;

    // Initial styling
    if (todo.isCompleted) {
        span.style.textDecoration = "line-through";
        span.style.color = "#999";
    }

    // When checkbox is clicked
    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
            span.style.color = "#999";
        } else {
            span.style.textDecoration = "none";
            span.style.color = "#333";
        }

        const updatedTodo = {
            ...todo,
            isCompleted: checkbox.checked
        };

        updateTodoStatus(updatedTodo);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.onclick = function () {
        deleteTodo(todo.id);
    };

    card.appendChild(checkbox);
    card.appendChild(span);
    card.appendChild(deleteBtn);

    return card;
}

// =====================
// LOAD TODOS
// =====================
function loadTodos() {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first");
        window.location.href = "login.html";
        return;
    }

    fetch(`${SERVER_URL}/api/v1/todo`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to load todos");
        }
        return response.json();
    })
    .then(todos => {
        const todoList = document.getElementById("todo-list");
        todoList.innerHTML = "";

        if (!todos || todos.length === 0) {
            todoList.innerHTML =
                '<p id="empty-message">No Todos yet. Add one below!</p>';
            return;
        }

        todos.forEach(todo => {
            todoList.appendChild(createTodoCard(todo));
        });
    })
    .catch(error => {
        document.getElementById("todo-list").innerHTML =
            '<p style="color:red">Failed to load todos!</p>';
    });
}

// =====================
// ADD TODO
// =====================
function addTodo() {
    const token = localStorage.getItem("token");

    const input = document.getElementById("new-todo");
    const todoText = input.value.trim();

    if (todoText === "") {
        alert("Enter a todo");
        return;
    }

    fetch(`${SERVER_URL}/api/v1/todo/create`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            title: todoText,
            isCompleted: false
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to add todo");
        }
        return response.json();
    })
    .then(() => {
        input.value = "";
        loadTodos();
    })
    .catch(error => {
        alert(error.message);
    });
}

// =====================
// UPDATE TODO
// =====================
function updateTodoStatus(todo) {
    const token = localStorage.getItem("token");

    fetch(`${SERVER_URL}/api/v1/todo`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(todo)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to update todo");
        }
        return response.json();
    })
    .then(() => {
        loadTodos();
    })
    .catch(error => {
        alert(error.message);
    });
}

// =====================
// DELETE TODO
// =====================
function deleteTodo(id) {
    const token = localStorage.getItem("token");

    fetch(`${SERVER_URL}/api/v1/todo/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to delete todo");
        }
        loadTodos();
    })
    .catch(error => {
        alert(error.message);
    });
}

// PAGE LOAD
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("todo-list")) {
        loadTodos();
    }
});