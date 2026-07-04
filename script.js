let appState = {
    tasks: [
        {
            id: 1,
            title: "Weather Core API Request Fetch Operations (Wed - 24)",
            project: "Project 1 (CloudHug Weather)",
            time: "4 Hours",
            status: "Completed"
        },
        {
            id: 2,
            title: "Dynamic Diagnostic Metric Interface Layouts (Thu - 25)",
            project: "Project 1 (CloudHug Weather)",
            time: "4 Hours",
            status: "Completed"
        },
        {
            id: 3,
            title: "Air Quality Matrix Statistics Parsing Logic (Fri Leave - 26)",
            project: "Project 2 (AirVision Dashboard)",
            time: "8 Hours",
            status: "Completed"
        },
        {
            id: 4,
            title: "Chart.js Dataset Integrations & Search Filters (Sat Leave - 27)",
            project: "Project 2 (AirVision Dashboard)",
            time: "8 Hours",
            status: "Completed"
        },
        {
            id: 5,
            title: "Modular Navigation Route Controller Layouts (Sun Leave - 28)",
            project: "Project 3 (Management Hub)",
            time: "8 Hours",
            status: "Completed"
        },
        {
            id: 6,
            title: "System Variable Style Sheet Theming Engine (Mon - 29)",
            project: "Project 3 (Management Hub)",
            time: "4 Hours",
            status: "Completed"
        },
        {
            id: 7,
            title: "Responsive Device Layout System Optimizations (Tue - 30)",
            project: "Project 3 (Management Hub)",
            time: "4 Hours",
            status: "Completed"
        }
    ]
};

const dom = {
    navButtons: document.querySelectorAll(".nav-btn"),
    sections: document.querySelectorAll(".content-section"),
    pageTitle: document.getElementById("page-title"),
    themeToggle: document.getElementById("theme-toggle-btn"),
    mobileMenuBtn: document.getElementById("mobile-menu-toggle"),
    sidebar: document.querySelector(".sidebar"),
    taskTableBody: document.getElementById("task-table-body"),
    taskModal: document.getElementById("task-modal"),
    openModalBtn: document.getElementById("open-task-modal-btn"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    taskForm: document.getElementById("task-creation-form"),
    countTotal: document.getElementById("count-total"),
    countHours: document.getElementById("count-hours"),
    countCompleted: document.getElementById("count-completed")
};

document.addEventListener("DOMContentLoaded", () => {
    setupNavigationListeners();
    setupThemeManagement();
    setupTaskManagement();
    renderApp();
});

function renderApp() {
    const currentProjects = appState.tasks.map((t) => t.project);
    dom.countTotal.textContent = [...new Set(currentProjects)].length;

    let aggregatedHrs = appState.tasks.reduce((sum, t) => sum + parseInt(t.time), 0);
    dom.countHours.textContent = aggregatedHrs + " Hours";

    let completedCount = appState.tasks.filter((t) => t.status === "Completed").length;
    dom.countCompleted.textContent = completedCount;

    dom.taskTableBody.innerHTML = "";
    appState.tasks.forEach((task) => {
        const row = document.createElement("tr");
        let statusModifierClass = task.status === "Completed" ? "completed" : "in-progress";
        row.innerHTML = `
            <td><strong>${task.title}</strong></td>
            <td>${task.project}</td>
            <td><i class="fa-regular fa-clock"></i> ${task.time}</td>
            <td><span class="status-tag ${statusModifierClass}">${task.status}</span></td>
            <td><button onclick="deleteTask(${task.id})" style="background:none; border:none; color:#ef4444; cursor:pointer; font-size:1.1rem;"><i class="fa-solid fa-trash-can"></i></button></td>
        `;
        dom.taskTableBody.appendChild(row);
    });
}

function setupNavigationListeners() {
    dom.navButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const targetViewID = button.getAttribute("data-target");
            dom.navButtons.forEach((btn) => btn.classList.remove("active"));
            dom.sections.forEach((sec) => sec.classList.remove("active"));

            button.classList.add("active");
            document.getElementById(targetViewID).classList.add("active");
            dom.pageTitle.textContent = button.textContent.trim();
            dom.sidebar.classList.remove("open");
        });
    });
    dom.mobileMenuBtn.addEventListener("click", () => dom.sidebar.classList.toggle("open"));
}

function setupThemeManagement() {
    dom.themeToggle.addEventListener("click", () => {
        const structuralActiveTheme = document.documentElement.getAttribute("data-theme");
        const nextThemeTarget = structuralActiveTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nextThemeTarget);
        dom.themeToggle.querySelector("span").textContent = nextThemeTarget === "dark" ? "Light Mode" : "Dark Mode";
    });
}

function setupTaskManagement() {
    dom.openModalBtn.addEventListener("click", () => dom.taskModal.classList.add("show"));
    dom.closeModalBtn.addEventListener("click", () => dom.taskModal.classList.remove("show"));

    dom.taskForm.addEventListener("submit", (e) => {
        e.preventDefault();
        appState.tasks.push({
            id: Date.now(),
            title: document.getElementById("task-title").value,
            project: document.getElementById("task-project").value,
            time: document.getElementById("task-time").value + " Hours",
            status: document.getElementById("task-status").value
        });
        dom.taskForm.reset();
        dom.taskModal.classList.remove("show");
        renderApp();
    });
}

window.deleteTask = function (id) {
    appState.tasks = appState.tasks.filter((t) => t.id !== id);
    renderApp();
};
