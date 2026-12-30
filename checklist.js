const highlightBtn = document.getElementById("highlight-btn");
const taskList = document.getElementById("task-list");
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-task");
const countText = document.getElementById("count");
let count = 3; // let, because it changes
highlightBtn.addEventListener("click", function () {
taskList.classList.toggle("highlight");
});
addBtn.addEventListener("click", function ()
 {
const text = taskInput.value.trim();
if (text === "") 
    {
return; // ignore an empty box
}
const li = document.createElement("li");
li.textContent = text;
taskList.appendChild(li);
taskInput.value = "";
count = count + 1;
countText.textContent = "Tasks: " + count;
});