const taskList = document.querySelector("#taskList");
const taskCards = [...document.querySelectorAll(".task-card")];
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const progressValue = document.querySelector("#progressValue");
const progressRingValue = document.querySelector("#progressRingValue");
const dueToday = document.querySelector("#dueToday");
const progressRing = document.querySelector(".progress-ring");
const taskDefaults = new Map(
  taskCards.map((card) => {
    const meta = card.querySelector(".task-meta");
    const dot = meta.querySelector(".status-dot");

    return [
      card,
      {
        dotClassName: dot.className,
        label: meta.childNodes[meta.childNodes.length - 1].textContent,
      },
    ];
  }),
);

function updateProgress() {
  const completedCount = taskCards.filter((card) => card.querySelector("input").checked).length;
  const percent = Math.round((completedCount / taskCards.length) * 100);
  const openTodayCount = taskCards.filter((card) => {
    return card.dataset.filterTags.includes("today") && !card.querySelector("input").checked;
  }).length;

  progressValue.textContent = `${percent}%`;
  progressRingValue.textContent = percent;
  progressRing.style.setProperty("--progress", percent);
  dueToday.textContent = `${openTodayCount} ${openTodayCount === 1 ? "task" : "tasks"}`;
}

function applyFilter(filter) {
  taskCards.forEach((card) => {
    card.classList.toggle("is-hidden", !card.dataset.filterTags.includes(filter));
  });
}

taskList.addEventListener("change", (event) => {
  if (!event.target.matches('input[type="checkbox"]')) {
    return;
  }

  const card = event.target.closest(".task-card");
  const meta = card.querySelector(".task-meta");
  const dot = meta.querySelector(".status-dot");
  const defaultState = taskDefaults.get(card);

  if (event.target.checked) {
    dot.className = "status-dot done";
    meta.lastChild.textContent = " Completed";
  } else {
    dot.className = defaultState.dotClassName;
    meta.lastChild.textContent = defaultState.label;
  }

  updateProgress();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    applyFilter(button.dataset.filter);
  });
});

updateProgress();
