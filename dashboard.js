// ---- Utility functions ----
function getUserSet() {
  let userSetData = localStorage.getItem("userSet");
  return userSetData ? new Set(JSON.parse(userSetData)) : new Set();
}

function saveUserSet(userSet) {
  localStorage.setItem("userSet", JSON.stringify([...userSet]));
}

// ---- Logout ----
function logout() {
  localStorage.removeItem("currentUser");
  // Redirect to signin page
  window.location.href = "signin.html";
}
// ---- Todo logic ----
async function addTodo() {
  let todoInput = document.getElementById("todo-input");
  let todoText = todoInput.value.trim();
  if (todoText === "") return;

  // Use the AI to get the category
  const category = await getTodoCategory(todoText);

  let currentUser = localStorage.getItem("currentUser");
  // Get todos, which are now objects
  let todos = JSON.parse(localStorage.getItem("todos_" + currentUser)) || [];

  // Push an object with text and category
  todos.push({ text: todoText, category: category });
  localStorage.setItem("todos_" + currentUser, JSON.stringify(todos));

  todoInput.value = "";
  renderTodos();
}

// New function to handle the API call
async function getTodoCategory(todoText) {
  const endpoints = [
    'http://localhost:3000/api/categorise', // local mock
    '/api/categorise' // production / vercel dev
  ];

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ todoText })
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      return data.category;
    } catch (err) {
      console.warn('Category fetch failed for', url, err.message);
      // try next endpoint
    }
  }

  // final fallback
  return 'General';
}


    function deleteTodo(index) {
      let currentUser = localStorage.getItem("currentUser");
      let todos = JSON.parse(localStorage.getItem("todos_" + currentUser)) || [];

      todos.splice(index, 1);
      localStorage.setItem("todos_" + currentUser, JSON.stringify(todos));

      renderTodos();
    }

// Update editTodo
function editTodo(index) {
  let currentUser = localStorage.getItem("currentUser");
  let todos = JSON.parse(localStorage.getItem("todos_" + currentUser)) || [];
  let list = document.getElementById("todo-list");
  let li = list.children[index];
  let textEl = li.querySelector(".todo-text");
  // Get the text from the todo object
  let oldText = todos[index].text;
  textEl.innerHTML = `<input type="text" value="${oldText}" id="edit-input-${index}">`;
  let actions = li.querySelector(".actions");
  actions.innerHTML = `
    <button class="save" onclick="saveEdit(${index})">Save</button>
    <button onclick="renderTodos()">Cancel</button>
  `;
}

// Update saveEdit to be an async function
async function saveEdit(index) {
  let currentUser = localStorage.getItem("currentUser");
  let todos = JSON.parse(localStorage.getItem("todos_" + currentUser)) || [];
  let input = document.getElementById("edit-input-" + index);
  const newText = input.value.trim();

  // If the text has changed, get a new category from the AI
  if (newText !== todos[index].text) {
    const newCategory = await getTodoCategory(newText);
    todos[index].text = newText;
    todos[index].category = newCategory;
  } else {
    todos[index].text = newText;
  }

  localStorage.setItem("todos_" + currentUser, JSON.stringify(todos));
  renderTodos();
}

// deleteTodo remains unchanged because it only uses the index
function deleteTodo(index) {
  let currentUser = localStorage.getItem("currentUser");
  let todos = JSON.parse(localStorage.getItem("todos_" + currentUser)) || [];
  todos.splice(index, 1);
  localStorage.setItem("todos_" + currentUser, JSON.stringify(todos));
  renderTodos();
}

    function saveEdit(index) {
      let currentUser = localStorage.getItem("currentUser");
      let todos = JSON.parse(localStorage.getItem("todos_" + currentUser)) || [];

      let input = document.getElementById("edit-input-" + index);
      todos[index] = input.value.trim();

      localStorage.setItem("todos_" + currentUser, JSON.stringify(todos));
      renderTodos();
    }


function renderTodos() {
  let currentUser = localStorage.getItem("currentUser");
  let todos = JSON.parse(localStorage.getItem("todos_" + currentUser)) || [];

  let list = document.getElementById("todo-list");
  let emptyState = document.getElementById("empty-state");
  let todoCount = document.getElementById("todo-count");

  list.innerHTML = "";

  if (todoCount) {
    const count = todos.length;
    todoCount.textContent = count === 1 ? "1 task" : `${count} tasks`;
  }

  if (todos.length === 0) {
    if (emptyState) emptyState.style.display = "block";
  } else {
    if (emptyState) emptyState.style.display = "none";

    todos.forEach((todo, index) => {
      let li = document.createElement("li");
      li.innerHTML = `
        <span class="todo-text">${todo.text}</span>
        <span class="todo-category">(${todo.category})</span>
        <div class="actions">
          <button class="edit" onclick="editTodo(${index})">✏️ Edit</button>
          <button class="delete" onclick="deleteTodo(${index})">🗑️ Delete</button>
        </div>
      `;
      list.appendChild(li);
    });
  }
}

function showTodoApp() {
  let currentUser = localStorage.getItem("currentUser");
  if (!currentUser) {
    // If no user is logged in, redirect to signin
    window.location.href = "signin.html";
        return;
      }

      // Get user's first name for welcome message
      let firstName = localStorage.getItem("firstname_" + currentUser);
      let displayName = firstName || currentUser;

      document.getElementById("todo-app").style.display = "block";
      document.getElementById("welcome").innerText = "Welcome, " + displayName + "!";
      renderTodos();
    }

    // ---- Auto show todos if already logged in ----
    window.onload = function() {
      showTodoApp();
    };