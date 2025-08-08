
let tasklist = [];
// array to store all the task
// each item will be an pbject with "task" and "due date" properties
// Example: (task: Buy Groceries, due date: 2023-10-01)


function validateForm() {
  const taskElement = document.getElementById("task-input");
  const dateElement = document.getElementById("date-input");

  const taskinput = taskElement.value.trim();
  const dateinput = dateElement.value;

 


    // if input are empty
    if (taskinput === "" || dateinput === "") {
            alert("Please enter the task and due date.");
        }else{
          addTask(taskinput, dateinput);
          // clear the input fields
          document.getElementById("task-input").value = "";
          document.getElementById("date-input").value = "";
        }
}
//create a task object
function addTask(task, date) {
  const taskitem = {
    task: task,  duedate: date
};

// add task item to task list
tasklist.push(taskitem);
  // display the updated task list
  displayTasks();
}

// function to display the task list

function displayTasks() {

  const taskListElement = document.getElementById("task-list");
  taskListElement.innerHTML = ""; // clear previous tasks

  if (tasklist.length === 0) {
    taskListElement.innerHTML = `
      <p class="text-gray-500 italic text-center mt-4">
        No tasks added yet.
      </p>`;
    return;
  }

  tasklist.forEach((item, index) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "flex justify-between items-center p-4 mb-2 bg-gray-100 rounded-lg shadow-sm";

    taskDiv.innerHTML = `
      <span class="text-gray-700 font-medium">
        ${item.task} <span class="text-sm text-gray-500">— ${item.duedate}</span>
      </span>
      <button 
        onclick="deleteTask(${index})" 
        class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition"
        aria-label="Delete task"
      >
        Delete
      </button>
    `;

    taskListElement.appendChild(taskDiv);
  });

  document.getElementById("filter-info").innerText = ""; // clear filter info


}

function clearTasks() {
  // Clear the task list array
  tasklist = [];
  // Clear the displayed tasks
  displayTasks();

}

function deleteTask(index) {
  tasklist.splice(index, 1); // delete task by item
  displayTasks(); // update display
}


function filterTasks() {
  const dateValue = document.getElementById("date-input").value;

  if (dateValue === "") {
    displayTasks(); // if no date is selected, show all tasks
    return;
  }

  
  const filteredTasks = tasklist
    .map((task, index) => ({ ...task, originalIndex: index }))
    .filter(task => task.duedate === dateValue);

  const taskListElement = document.getElementById("task-list");
  taskListElement.innerHTML = "";

  if (filteredTasks.length === 0) {
    taskListElement.innerHTML = `
      <p class="text-gray-500 italic text-center mt-4">
        No tasks found for selected date.
      </p>`;
    return;
  }

  // using forEach to display filtered tasks
  filteredTasks.forEach((item) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "flex justify-between items-center p-4 mb-2 bg-gray-100 rounded-lg shadow-sm";

    taskDiv.innerHTML = `
      <span class="text-gray-700 font-medium">
        ${item.task} <span class="text-sm text-gray-500">— ${item.duedate}</span>
      </span>
      <button 
        onclick="deleteTask(${item.originalIndex})" 
        class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition"
      >
        Delete
      </button>
    `;

    taskListElement.appendChild(taskDiv);
  });

  // display filter info
  document.getElementById("filter-info").innerText = `Filtered by: ${dateValue}`;
}

