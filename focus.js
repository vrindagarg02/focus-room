// ============================================
// STEP 1 — GET ALL ELEMENTS FROM HTML
// We use getElementById to find elements by their id
// Think of this as — "go find this element and store it in a variable"
// ============================================

const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const startBtn       = document.getElementById("startBtn");
const resetBtn       = document.getElementById("resetBtn");
const pomodoroBtn    = document.getElementById("pomodoroBtn");
const shortBreakBtn  = document.getElementById("shortBreakBtn");
const longBreakBtn   = document.getElementById("longBreakBtn");
const todoInput      = document.getElementById("todoInput");
const addTaskBtn     = document.getElementById("addTaskBtn");
const todoList       = document.getElementById("todoList");
const streakCount    = document.getElementById("streakCount");
const quoteText      = document.getElementById("quoteText");

// ============================================
// STEP 2 — TIMER VARIABLES
// These are the values the timer will use
// ============================================

let minutes = 25;    // starting minutes
let seconds = 0;     // starting seconds
let timerInterval;   // this will hold our setInterval — explained below
let isRunning = false; // tracks if timer is currently running or not

// ============================================
// STEP 3 — MOTIVATIONAL QUOTES
// An array of quotes — JS will pick one randomly
// ============================================

const quotes = [
  "Focus on the process, not the result.",
  "One session at a time. You got this.",
  "Small steps every day lead to big results.",
  "Discipline is choosing what you want most over what you want now.",
  "Your future self is watching. Make them proud.",
  "Stay consistent. Progress is happening.",
  "The secret of getting ahead is getting started."
];

// This function picks a random quote and displays it
function showRandomQuote() {
  // Math.random() gives a decimal between 0 and 1
  // Multiply by quotes.length gives a number between 0 and 6
  // Math.floor() removes the decimal — gives whole number like 0,1,2,3,4,5,6
  let randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.innerText = quotes[randomIndex];
}

// Call this function immediately when page loads
showRandomQuote();

// ============================================
// STEP 4 — DISPLAY TIMER FUNCTION
// This updates what the user sees on screen
// ============================================

function updateDisplay() {
  // If minutes is 8 — show "08" not just "8"
  // String(8).padStart(2, "0") adds a zero in front if number is less than 10
  minutesDisplay.innerText = String(minutes).padStart(2, "0");
  secondsDisplay.innerText = String(seconds).padStart(2, "0");
}

// ============================================
// STEP 5 — THE TIMER LOGIC
// setInterval runs a function repeatedly every X milliseconds
// 1000 milliseconds = 1 second
// ============================================

function startTimer() {
  // setInterval runs the function inside it every 1 second
  timerInterval = setInterval(function() {

    if (seconds > 0) {
      // If seconds are more than 0 — just decrease seconds by 1
      seconds--;

    } else if (minutes > 0) {
      // If seconds hit 0 but minutes still remain
      // decrease minutes by 1 and reset seconds to 59
      minutes--;
      seconds = 59;

    } else {
      // Both minutes and seconds are 0 — timer finished!
      clearInterval(timerInterval); // stop the timer
      isRunning = false;
      startBtn.innerText = "Start"; // reset button text
      updateStreak(); // add one to streak count
      showRandomQuote(); // show a new quote
      alert("Session complete! Take a break 🎉"); // notify user
    }

    // After every second update what user sees on screen
    updateDisplay();

  }, 1000); // 1000 = run every 1 second
}

// ============================================
// STEP 6 — START AND PAUSE BUTTON
// Same button works for both start and pause
// ============================================

startBtn.addEventListener("click", function() {

  if (isRunning) {
    // Timer is running — so PAUSE it
    clearInterval(timerInterval); // stop the interval
    isRunning = false;
    startBtn.innerText = "Resume"; // change button text

  } else {
    // Timer is not running — so START it
    startTimer();
    isRunning = true;
    startBtn.innerText = "Pause"; // change button text
  }

});

// ============================================
// STEP 7 — RESET BUTTON
// Stops timer and goes back to default values
// ============================================

resetBtn.addEventListener("click", function() {
  clearInterval(timerInterval); // stop the timer completely
  isRunning = false;
  minutes = 25; // go back to 25 minutes
  seconds = 0;  // go back to 0 seconds
  startBtn.innerText = "Start"; // reset button text
  updateDisplay(); // update screen immediately
});

// ============================================
// STEP 8 — MODE BUTTONS
// Pomodoro / Short Break / Long Break
// ============================================

// This function removes active class from all buttons
// then adds it only to the clicked button
function setActiveMode(clickedBtn) {
  // Remove active from all three buttons first
  pomodoroBtn.classList.remove("active");
  shortBreakBtn.classList.remove("active");
  longBreakBtn.classList.remove("active");

  // Add active only to the button that was clicked
  clickedBtn.classList.add("active");
}

pomodoroBtn.addEventListener("click", function() {
  clearInterval(timerInterval); // stop any running timer
  isRunning = false;
  minutes = 25; // pomodoro = 25 minutes
  seconds = 0;
  startBtn.innerText = "Start";
  setActiveMode(pomodoroBtn);
  updateDisplay();
});

shortBreakBtn.addEventListener("click", function() {
  clearInterval(timerInterval);
  isRunning = false;
  minutes = 5; // short break = 5 minutes
  seconds = 0;
  startBtn.innerText = "Start";
  setActiveMode(shortBreakBtn);
  updateDisplay();
});

longBreakBtn.addEventListener("click", function() {
  clearInterval(timerInterval);
  isRunning = false;
  minutes = 15; // long break = 15 minutes
  seconds = 0;
  startBtn.innerText = "Start";
  setActiveMode(longBreakBtn);
  updateDisplay();
});

// ============================================
// STEP 9 — TO DO LIST
// Add tasks, mark as done, delete tasks
// ============================================

function addTask() {
  // Read what user typed in the input box
  let taskText = todoInput.value.trim();
  // .trim() removes empty spaces from start and end

  // If input is empty — do nothing
  if (taskText === "") {
    alert("Please type a task first!");
    return; // stop the function here
  }

  // CREATE a new li element
  let newTask = document.createElement("li");

  // Put the task text inside it
  newTask.innerText = taskText;

  // When user clicks the task — mark it as done
  newTask.addEventListener("click", function() {
    newTask.classList.toggle("done");
    // toggle means — if done class exists remove it, if not add it
  });

  // ADD the new task to the ul list in HTML
  todoList.appendChild(newTask);

  // CLEAR the input box after adding
  todoInput.value = "";

  // Save tasks to localStorage so they dont disappear on refresh
  saveTasks();
}

// Add task when button is clicked
addTaskBtn.addEventListener("click", addTask);

// Add task when user presses Enter key in input box
todoInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask(); // run addTask when Enter is pressed
  }
});

// ============================================
// STEP 10 — LOCALSTORAGE
// Save and load tasks so they persist after page refresh
// ============================================

function saveTasks() {
  // Get all li elements from the list
  let tasks = todoList.querySelectorAll("li");

  // Create an empty array to store task data
  let taskArray = [];

  // Loop through each task and save its text and done status
  tasks.forEach(function(task) {
    taskArray.push({
      text: task.innerText,
      done: task.classList.contains("done")
      // contains returns true if element has that class
    });
  });

  // Convert array to string and save in localStorage
  localStorage.setItem("focusRoomTasks", JSON.stringify(taskArray));
}

function loadTasks() {
  // Get saved tasks from localStorage
  let saved = localStorage.getItem("focusRoomTasks");

  // If nothing saved yet — stop here
  if (!saved) return;

  // Convert string back to array
  let taskArray = JSON.parse(saved);

  // Loop through saved tasks and recreate each one
  taskArray.forEach(function(taskData) {
    let newTask = document.createElement("li");
    newTask.innerText = taskData.text;

    // If task was marked done before — add done class back
    if (taskData.done) {
      newTask.classList.add("done");
    }

    // Add click to toggle done again
    newTask.addEventListener("click", function() {
      newTask.classList.toggle("done");
      saveTasks();
    });

    todoList.appendChild(newTask);
  });
}

// Load saved tasks immediately when page opens
loadTasks();

// ============================================
// STEP 11 — STREAK COUNTER
// Counts how many sessions completed today
// ============================================

function updateStreak() {
  // Get current streak from localStorage
  let currentStreak = localStorage.getItem("focusStreak");

  // If no streak saved yet — start from 0
  if (!currentStreak) {
    currentStreak = 0;
  }

  // Convert from string to number and add 1
  currentStreak = Number(currentStreak) + 1;

  // Save updated streak back to localStorage
  localStorage.setItem("focusStreak", currentStreak);

  // Update what user sees on screen
  streakCount.innerText = currentStreak;
}

function loadStreak() {
  // Load streak when page opens
  let saved = localStorage.getItem("focusStreak");
  if (saved) {
    streakCount.innerText = saved;
  }
}

// Load streak immediately when page opens
loadStreak();

// ============================================
// STEP 12 — INITIALIZE
// Run these when page first loads
// ============================================

updateDisplay(); // show 25:00 on screen immediately