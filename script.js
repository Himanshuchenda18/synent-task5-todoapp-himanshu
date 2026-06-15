/* =====================================
TASKFLOW TODO APPLICATION
JavaScript Functionality
===================================== */

// VARIABLES

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// SELECT HTML ELEMENTS

const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskContainer = document.getElementById("taskContainer");
const searchInput = document.getElementById("searchInput");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");

// ADD TASK FUNCTION

function addTask(){
const taskText = taskInput.value.trim();

if(taskText === ""){
alert("Please enter a task");
return;
}

const newTask = {
id:Date.now(),
title:taskText,
priority:prioritySelect.value,
completed:false,
date:new Date().toLocaleString()
};

tasks.push(newTask);
saveLocalStorage();
renderTasks();
taskInput.value="";
}

// DISPLAY TASKS

function renderTasks(){

taskContainer.innerHTML="";

let filteredTasks = tasks.filter(task=>{

if(currentFilter==="completed"){
return task.completed;
}
else if(currentFilter==="pending"){
return !task.completed;
}
return true;

});

const searchValue = searchInput.value.toLowerCase();

filteredTasks = filteredTasks.filter(task=>{
return task.title.toLowerCase().includes(searchValue);
});

if(filteredTasks.length===0){

taskContainer.innerHTML=`
<div class="empty">
<h3>No Tasks Found</h3>
<p>Add a new task to get started</p>
</div>
`;

updateStatistics();
return;

}

filteredTasks.forEach(task=>{

const taskCard=document.createElement("div");

taskCard.className="task-card";

if(task.completed){
taskCard.classList.add("completed-task");
}

taskCard.innerHTML=`

<div class="task-details">

<h3>${task.title}</h3>

<p>${task.date}</p>

<span class="priority">
${task.priority}
</span>

</div>

<div class="task-actions">

<button onclick="completeTask(${task.id})">
<i class="fa-solid fa-check"></i>
</button>

<button onclick="editTask(${task.id})">
<i class="fa-solid fa-pen"></i>
</button>

<button onclick="deleteTask(${task.id})">
<i class="fa-solid fa-trash"></i>
</button>

</div>

`;

taskContainer.appendChild(taskCard);

});

updateStatistics();

}

// DELETE TASK

function deleteTask(id){

tasks=tasks.filter(task=>task.id!==id);

saveLocalStorage();

renderTasks();

}

// EDIT TASK

function editTask(id){

const task=tasks.find(task=>task.id===id);

let updatedTask=prompt(
"Edit your task:",
task.title
);

if(updatedTask!==null && updatedTask.trim()!==""){

task.title=updatedTask;

saveLocalStorage();

renderTasks();

}

}

// COMPLETE TASK

function completeTask(id){

const task=tasks.find(task=>task.id===id);

task.completed=!task.completed;

saveLocalStorage();

renderTasks();

}

// SEARCH TASK

function searchTask(){

renderTasks();

}

// SAVE LOCAL STORAGE

function saveLocalStorage(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

// LOAD TASKS

function loadTasks(){

renderTasks();

}

// UPDATE STATISTICS

function updateStatistics(){

totalTasks.innerText=tasks.length;

completedTasks.innerText=
tasks.filter(task=>task.completed).length;

pendingTasks.innerText=
tasks.filter(task=>!task.completed).length;

}

// DARK MODE

themeToggle.addEventListener(
"click",
()=>{
document.body.classList.toggle("dark");
});

// EVENT LISTENERS

addTaskBtn.addEventListener(
"click",
addTask
);

searchInput.addEventListener(
"input",
searchTask
);

filterButtons.forEach(button=>{

button.addEventListener(
"click",
()=>{

currentFilter=button.dataset.filter;

filterButtons.forEach(btn=>{
btn.classList.remove("active");
});

button.classList.add("active");

renderTasks();

}

);

});

// ENTER KEY ADD TASK

taskInput.addEventListener(
"keypress",
function(event){

if(event.key==="Enter"){
addTask();
}

});

// INITIAL LOAD

loadTasks();