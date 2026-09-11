// TaskFlow Pro - State & Logic
const STORAGE_KEY = 'taskflow_pro_tasks';

// Default initial tasks if user has no data yet
const DEFAULT_TASKS = [
  {
    id: '1',
    title: 'Master JavaScript ES6+ Features',
    completed: true,
    priority: 'high',
    category: 'study',
    dueDate: '2026-09-10'
  },
  {
    id: '2',
    title: 'Build sleek modern portfolio showcase',
    completed: false,
    priority: 'high',
    category: 'work',
    dueDate: '2026-09-15'
  },
  {
    id: '3',
    title: 'Drink 2L of water and morning stretch',
    completed: false,
    priority: 'medium',
    category: 'health',
    dueDate: ''
  }
];

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_TASKS;
let currentFilter = 'all';
let searchQuery = '';

// DOM Elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const categorySelect = document.getElementById('category-select');
const dueDateInput = document.getElementById('due-date');
const searchInput = document.getElementById('search-input');
const taskList = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const filterTabs = document.querySelectorAll('.tab-btn');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const taskCounts = document.getElementById('task-counts');
const itemsLeftEl = document.getElementById('items-left');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const clearAllBtn = document.getElementById('clear-all-btn');
const toastEl = document.getElementById('toast');
const dateDisplay = document.getElementById('current-date-display');

// Initialize Date in Header
const options = { weekday: 'long', month: 'short', day: 'numeric' };
dateDisplay.textContent = new Date().toLocaleDateString('en-US', options);

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  render();
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2500);
}

function getFilteredTasks() {
  return tasks.filter(task => {
    const matchesFilter = 
      currentFilter === 'all' ? true :
      currentFilter === 'active' ? !task.completed :
      task.completed;

    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });
}

function updateStats() {
  const total = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = total - completedCount;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${percent}% Completed`;
  taskCounts.textContent = `${completedCount} / ${total} Tasks`;
  itemsLeftEl.textContent = `${activeCount} ${activeCount === 1 ? 'item' : 'items'} remaining`;
}

function render() {
  const filtered = getFilteredTasks();
  taskList.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.style.display = 'flex';
  } else {
    emptyState.style.display = 'none';

    filtered.forEach(task => {
      const li = document.createElement('li');
      li.className = `task-item ${task.completed ? 'completed' : ''}`;
      li.dataset.id = task.id;

      // Category icon helper
      const catMap = {
        work: '💼 Work',
        personal: '🌱 Personal',
        study: '📚 Study',
        health: '⚡ Health'
      };

      li.innerHTML = `
        <div class="task-left">
          <div class="checkbox-custom" onclick="toggleTask('${task.id}')" title="Toggle status">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
          <div class="task-details">
            <span class="task-text">${escapeHtml(task.title)}</span>
            <div class="task-meta">
              <span class="badge-priority ${task.priority}">${task.priority}</span>
              <span class="badge-category">${catMap[task.category] || task.category}</span>
              ${task.dueDate ? `<span class="task-due">📅 ${task.dueDate}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="task-actions">
          <button class="icon-btn" onclick="editTask('${task.id}')" title="Edit task">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="icon-btn delete" onclick="deleteTask('${task.id}')" title="Delete task">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      `;

      taskList.appendChild(li);
    });
  }

  updateStats();
}

function escapeHtml(string) {
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Global actions attached to window for inline events
window.toggleTask = function(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveTasks();
};

window.deleteTask = function(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  showToast('Task removed');
};

window.editTask = function(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  const newTitle = prompt('Edit task title:', task.title);
  if (newTitle !== null && newTitle.trim() !== '') {
    task.title = newTitle.trim();
    saveTasks();
    showToast('Task updated');
  }
};

// Form submit
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  const newTask = {
    id: Date.now().toString(),
    title: text,
    completed: false,
    priority: prioritySelect.value,
    category: categorySelect.value,
    dueDate: dueDateInput.value
  };

  tasks.unshift(newTask);
  saveTasks();
  taskInput.value = '';
  dueDateInput.value = '';
  showToast('Task added successfully!');
});

// Search input
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  render();
});

// Filter Tabs
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    render();
  });
});

// Clear Completed
clearCompletedBtn.addEventListener('click', () => {
  const prevCount = tasks.length;
  tasks = tasks.filter(t => !t.completed);
  if (tasks.length < prevCount) {
    saveTasks();
    showToast('Cleared completed tasks');
  } else {
    showToast('No completed tasks to clear');
  }
});

// Clear All
clearAllBtn.addEventListener('click', () => {
  if (tasks.length === 0) return;
  if (confirm('Are you sure you want to reset all tasks?')) {
    tasks = [];
    saveTasks();
    showToast('All tasks cleared');
  }
});

// Initial Render
render();
