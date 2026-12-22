

const addTodoBtn = document.getElementById("addTodoBtn");
const inputTag = document.getElementById("todoInput");
const todoListUl = document.getElementById("todoList");
const remaining = document.getElementById("remaining-count")
const clearCompletedBtn = document.getElementById("clearCompletedBtn")
const allBtn = document.getElementById("all")
const activeBtn = document.getElementById("active")
const completedBtn = document.getElementById("completed")


let todoText    // This should be populeted when the user clicks on Add button

let currentFilter = "all";

let todos = [];
let todoString = localStorage.getItem("todos")

// If we have todos in the localStorage , we will read it

if (todoString) {
    todos = JSON.parse(todoString);
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
}



// populateTodos function

const populateTodods = () => {
    let string = "";

    let displayTodos = todos;

    if (currentFilter === "active") {
        displayTodos = todos.filter(todo => !todo.isCompleted);
    } else if (currentFilter === "completed") {
        displayTodos = todos.filter(todo => todo.isCompleted);
    }



    for (const todo of displayTodos) {
        string += `
        <li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
                    <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""}>
            <span class="todo-text">${todo.title}</span>
            <button class="delete-btn">×</button>
        </li>`;
    }

    todoListUl.innerHTML = string;




    // Checkbox listeners here

    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")

    todoCheckboxes.forEach((element) => {
        element.addEventListener("click", (e) => {

            if (e.target.checked) {
                element.parentNode.classList.add("completed")
                // Grab this todo from todos array and update the todos array to set this todo's isCompleted attribute as true

                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
                localStorage.setItem("todos", JSON.stringify(todos))
            }
            else {
                element.parentNode.classList.remove("completed")

                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
                localStorage.setItem("todos", JSON.stringify(todos))
            }
        })
    })




    // Handle the clearCompleted button

    clearCompletedBtn.addEventListener("click", () => {
        todos = todos.filter((todo) => todo.isCompleted == false)
        populateTodods()
        localStorage.setItem("todos", JSON.stringify(todos))
    })




    // Handle the delete button

    const deleteBtns = document.querySelectorAll(".delete-btn")

    deleteBtns.forEach((element) => {
        element.addEventListener("click", (e) => {

            const confirmation = confirm("Do you want to delete this todo ")
            if (confirmation) {
                todos = todos.filter((todo) => {
                    return todo.id != e.target.parentNode.id;
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
                localStorage.setItem("todos", JSON.stringify(todos))
                populateTodods()
            }
        })
    })

}





// handles Add button

addTodoBtn.addEventListener("click", () => {

    todoText = inputTag.value;

    // check if the length of todo is greater than 3

    if (todoText.trim().length < 4) {
        alert("You cannot add a todo that small!")
        return
    }

    inputTag.value = "";

    let todo = {
        id: Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length
    localStorage.setItem("todos", JSON.stringify(todos))

    populateTodods();
});






//Handle the Filter buttons (All , Active, Completed)

const filterBtns = document.querySelectorAll(".filter-btn");

function setActiveButton(clickedBtn) {
    filterBtns.forEach(btn => btn.classList.remove("active"));
    clickedBtn.classList.add("active");
}

allBtn.addEventListener("click", () => {
    setActiveButton(allBtn);
    currentFilter = "all";
    populateTodods();
});

activeBtn.addEventListener("click", () => {
    setActiveButton(activeBtn);
    currentFilter = "active";
    populateTodods();
});

completedBtn.addEventListener("click", () => {
    setActiveButton(completedBtn);
    currentFilter = "completed";
    populateTodods();
});



// Final populatetodos() function call

populateTodods();
remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length



