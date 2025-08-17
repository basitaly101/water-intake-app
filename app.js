// App state using an object to manage water intake
const appState = {
  waterAmount: 0, // Current water amount in liters
  goal: 4, // Daily goal in liters
  history: [], // History of water intake
  lastAction: null, // Last action for undo functionality
};
// using Dom element in arr
const domElements = [
  document.getElementById("waterAmount"),
  document.getElementById("waterFill"),
  document.getElementById("progressFill"),
  document.getElementById("currentGoal"),
  document.getElementById("historyItems"),
  document.getElementById("bubblesContainer"),
  document.getElementById("addBtn"),
  document.getElementById("minusBtn"),
  document.getElementById("resetBtn"),
];

// Destructure DOM elements
const [
  waterAmountEl,
  waterFillEl,
  progressFillEl,
  currentGoalEl,
  historyItemsEl,
  bubblesContainer,
  addBtn,
  minusBtn,
  resetBtn,
] = domElements;

// Function to format time
function formatTime(Date) {
  const hours = Date.getHours().toString().padStart(2, "0");
  const minutes = Date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

// Function to create bubbles
function createBubbles() {
  bubblesContainer.innerHTML = "";
  const bubbleCount = Math.floor(appState.waterAmount * 15); // Adjust bubble count based on water amount
  for (let i = 0; i < bubbleCount; i++) {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");

    const size = Math.random() * 15 + 5;
    const left = Math.random() * 180 + 10;
    const duration = Math.random() * 6 + 4;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${left}px`;
    bubble.style.animationDuration = `${duration}s`;
    bubble.style.animationDelay = `${Math.random() * 2}s`;

    bubblesContainer.appendChild(bubble);
  }
}

// create the fuction for updating the display
function updateDisplay() {
  // Update water amount display
  waterAmountEl.textContent = `${appState.waterAmount.toFixed(1)} Liters`;
  const fillPercentage = Math.min(
    90,
    (appState.waterAmount / appState.goal) * 90
  );
  waterFillEl.style.height = `${fillPercentage}%`;
  // Update progress fill
  const progressPercentage = Math.min(
    100,
    (appState.waterAmount / appState.goal) * 100
  );
  progressFillEl.style.width = `${progressPercentage}%`;
  currentGoalEl.textContent = appState.waterAmount.toFixed(1);
  updateHistory();
  createBubbles();
}

// Update history display
function updateHistory() {
  if (appState.history.length === 0) {
    historyItemsEl.innerHTML = `
     <div class="history-item">
        <span>No entries yet</span>
         <span>0.0L</span>
   </div>
                `;
    return;
  }

  historyItemsEl.innerHTML = "";

  const historyLength = appState.history.length;
  for (let i = 0; i < historyLength; i++) {
    const entry = appState.history[i];
    const item = document.createElement("div");
    item.classList.add("history-item");

    // Set a timeout to stagger the animation
    setTimeout(() => {
      item.style.opacity = 1;
      item.style.transform = "translateY(0)";
    }, i * 50);

    item.innerHTML = `
                    <span>${entry.time}</span>
                    <span>${entry.amount > 0 ? "+" : ""}${entry.amount.toFixed(
      1
    )}L</span>
                `;
    historyItemsEl.appendChild(item);
  }
}

//  add water function
function addWater(amount) {
  if (amount < 0 && appState.waterAmount + amount < 0) appState.waterAmount = 0;
  else appState.waterAmount += amount;
  appState.lastAction = {
    amount,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
  appState.history.push({
    amount,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  });
  updateDisplay();

  // Animation effect
  waterFillEl.style.transition =
    "height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)";
  setTimeout(() => {
    waterFillEl.style.transition = "";
  }, 800);
}

// Undo last action
function undoLastAction() {
  if (addWater.lastAction) {
    addWater(-appState.lastAction.amount);
    appState.lastAction = null;
  }
}

// create reset function
function resetCounter() {
  appState.waterAmount = 0;
  appState.history = [];
  appState.lastAction = null;
  updateDisplay();
  waterFillEl.style.transition = "height 0.5s ease-in-out";
  waterFillEl.style.height = "0%";
}
// Event listeners
addBtn.addEventListener("click", function () {
  addWater(0.25);
  this.classList.add("active");
  setTimeout(() => this.classList.remove("active"), 200);
});

minusBtn.addEventListener("click", function () {
  addWater(-0.25);
  this.classList.add("active");
  setTimeout(() => this.classList.remove("active"), 200);
});

resetBtn.addEventListener("click", function () {
  resetCounter();
  this.classList.add("active");
  setTimeout(() => this.classList.remove("active"), 300);
});

document.addEventListener("keydown", function (e) {
  if (e.key === "+") {
    addWater(0.25);
    addBtn.classList.add("active");
    setTimeout(() => addBtn.classList.remove("active"), 200);
  } else if (e.key === "-") {
    addWater(-0.25);
    minusBtn.classList.add("active");
    setTimeout(() => minusBtn.classList.remove("active"), 200);
  } else if (e.key === "r" || e.key === "R") {
    resetCounter();
    resetBtn.classList.add("active");
    setTimeout(() => resetBtn.classList.remove("active"), 300);
  } else if (e.key === "z" && e.ctrlKey) {
    undoLastAction();
  }
});

updateDisplay();

// Add initial demo with setTimeout
setTimeout(() => {
  addWater(0.5);
  setTimeout(() => {
    addWater(0.75);
  }, 1000);
}, 1500);
