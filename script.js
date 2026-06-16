let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const categorySelect = document.getElementById("categorySelect");
const prioritySelect = document.getElementById("prioritySelect");
const dueDate = document.getElementById("dueDate");

const addTaskBtn = document.getElementById("addTaskBtn");
const taskContainer = document.getElementById("taskContainer");

const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completionRate = document.getElementById("completionRate");
const productivityScore = document.getElementById("productivityScore");

const sortSelect = document.getElementById("sortSelect");

const themeSelect = document.getElementById("themeSelect");

const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");

const resetBtn = document.getElementById("resetBtn");

function save(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function addTask(){

const title = taskInput.value.trim();
if(title==="") return;

const task = {
id:Date.now(),
title,
category:categorySelect.value,
priority:prioritySelect.value,
due:dueDate.value,
completed:false,
created:new Date().toLocaleString()
};

tasks.push(task);
save();

taskInput.value="";
dueDate.value="";

render();
showToast("Task Added Successfully","green");
}

function toggleTask(id){
const task = tasks.find(t=>t.id===id);
if(!task) return;

task.completed = !task.completed;
save();
render();
}

function deleteTask(id){
if(!confirm("Delete this task?")) return;
tasks = tasks.filter(t=>t.id!==id);
save();
render();
}

function editTask(id){
const task = tasks.find(t=>t.id===id);
if(!task) return;

const updated = prompt("Edit Task",task.title);

if(updated && updated.trim()!==""){
task.title = updated;
save();
render();
}
}

function getUrgency(task){

if(!task.due) return "";

const today = new Date();
const due = new Date(task.due);

const diff = Math.ceil((due - today)/(1000*60*60*24));

if(diff < 0) return "overdue";
if(diff === 0) return "today";
if(diff === 1) return "tomorrow";

return "";
}

function resetAll(){
if(!confirm("Are you sure you want to delete ALL tasks?")) return;
tasks = [];
save();
render();
}

function getFiltered(){

let data = [...tasks];

if(currentFilter==="completed"){
data = data.filter(t=>t.completed);
}

if(currentFilter==="pending"){
data = data.filter(t=>!t.completed);
}

const search = searchInput.value.toLowerCase();

data = data.filter(t=>
t.title.toLowerCase().includes(search)
);

if(sortSelect.value==="priority"){
const order = {High:1,Medium:2,Low:3};
data.sort((a,b)=>order[a.priority]-order[b.priority]);
}

if(sortSelect.value==="date"){
data.sort((a,b)=>new Date(a.due||0)-new Date(b.due||0));
}

return data;
}

function updateStats(){

const total = tasks.length;
const completed = tasks.filter(t=>t.completed).length;
const pending = total-completed;

const percent = total ? Math.round((completed/total)*100) : 0;
const score = Math.min(100,percent + tasks.length*2);

totalTasks.innerText = total;
completedTasks.innerText = completed;
pendingTasks.innerText = pending;
completionRate.innerText = percent + "%";
productivityScore.innerText = score;

if(progressBar) progressBar.style.width = percent + "%";
if(progressPercent) progressPercent.innerText = percent + "%";
}

function render(){

taskContainer.innerHTML = "";

const data = getFiltered();

if(data.length===0){
taskContainer.innerHTML = "<div class='empty'>No Tasks Found</div>";
updateStats();
return;
}

data.forEach(task=>{

const div = document.createElement("div");

div.className = "task-card";
const urgency = getUrgency(task);

if(urgency==="overdue") div.classList.add("overdue");
if(urgency==="today") div.classList.add("today");
if(urgency==="tomorrow") div.classList.add("tomorrow");

if(task.completed){
div.classList.add("completed");
}

div.innerHTML = `
<div>
<h3>${task.title}</h3>
<p>Created: ${task.created}</p>
<p>Due: ${task.due || "No deadline"}</p>

<span class="category">${task.category}</span>
<span class="priority ${task.priority}">${task.priority}</span>
</div>

<div class="task-actions">
<button onclick="toggleTask(${task.id})">Complete</button>
<button onclick="editTask(${task.id})">Edit</button>
<button onclick="deleteTask(${task.id})">Delete</button>
</div>
`;

taskContainer.appendChild(div);
});


updateStats();
}

themeSelect.addEventListener("change",()=>{

document.body.className="";

if(themeSelect.value==="dark"){
document.body.classList.add("dark");
}

else if(themeSelect.value==="ocean"){
document.body.classList.add("ocean");
}

else if(themeSelect.value==="neon"){
document.body.classList.add("neon");
}

else if(themeSelect.value==="minimal"){
document.body.classList.add("minimal");
}

else if(themeSelect.value==="glass"){
document.body.classList.add("glass");
}

});

addTaskBtn.addEventListener("click",addTask);

searchInput.addEventListener("input",render);

sortSelect.addEventListener("change",render);

document.querySelectorAll(".filter-btn").forEach(btn=>{
btn.addEventListener("click",()=>{
document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
currentFilter = btn.dataset.filter;
render();
});
});

resetBtn.addEventListener("click",resetAll);

taskInput.addEventListener("keypress",(e)=>{
if(e.key==="Enter") addTask();
});

render();
updateStats();

function showToast(message,color){
const toast=document.getElementById("toast");
toast.innerText=message;
toast.style.background=color;
toast.classList.add("show");

setTimeout(()=>{
toast.classList.remove("show");
},2000);
}

