window.addEventListener("DOMContentLoaded", domLoaded);

function domLoaded() 
{
    const addBtn = document.querySelector("#addBtn");
    const taskInput = document.querySelector("#taskInput");

    // register Add button's click event handler
    addBtn.addEventListener("click", addBtnClick);


    taskInput.addEventListener("keyup", function(event) 
    {
    if (event.key === "Enter") 
    {
        addBtnClick();
    }
    });

    // attach removeTask() to existing ✖ buttons
    const doneButtons = document.querySelectorAll(".done-btn");
    doneButtons.forEach(btn => btn.addEventListener("click", removeTask));
}

function addBtnClick() 
{
    const taskInput = document.querySelector("#taskInput");
    const newTask = taskInput.value.trim();


    if (newTask === "") 
    {
        return; // Don't add empty tasks
    }

    // Add the new task
    addTask(newTask);


    taskInput.value = "";
    taskInput.focus();
}

function addTask(taskText) 
{
    // create a new <li> element
    const li = document.createElement("li");

    // set <li> innerHTML to the required format
    li.innerHTML = `<span class="task-text">${taskText}</span><button class="done-btn">&#10006;</button>`;

    // find <ol> node and append the new <li>
    const taskList = document.querySelector("#taskList");
    taskList.appendChild(li);


    // attach removeTask() to the newly added done button
    const doneButtons = document.querySelectorAll(".done-btn");
    const lastButton = doneButtons[doneButtons.length - 1];
    lastButton.addEventListener("click", removeTask);
}

function removeTask(event) 
{
    // get the parent <li> of the clicked button
    const li = event.target.parentNode;

    // get the <ol> that contains the <li>
    const taskList = li.parentNode;

    // remove the <li> from the <ol>
    taskList.removeChild(li);
}