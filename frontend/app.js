const API_URL = 'http://localhost:3000';

const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const emptyMessage = document.getElementById('emptyMessage');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');

let tasks = [];

async function init() {
    await loadTasks();
    setupEventListeners();
}

function setupEventListeners() {
    addButton.addEventListener('click', handleAddTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    });
}

async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        const data = await response.json();
        
        if (data.success) {
            tasks = data.tasks;
            renderTasks();
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
        showError('Failed to load tasks. Make sure the server is running.');
    }
}

async function handleAddTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        showError('Please enter a task!');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ task: taskText }),
        });
        
        const data = await response.json();
        
        if (data.success) {
            tasks.push(data.task);
            renderTasks();
            taskInput.value = '';
            taskInput.focus();
        } else {
            showError(data.error || 'Failed to add task');
        }
    } catch (error) {
        console.error('Error adding task:', error);
        showError('Failed to add task. Make sure the server is running.');
    }
}

async function deleteTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'DELETE',
        });
        
        const data = await response.json();
        
        if (data.success) {
            tasks = tasks.filter(task => task.id !== taskId);
            renderTasks();
        }
    } catch (error) {
        console.error('Error deleting task:', error);
        showError('Failed to delete task');
    }
}

async function toggleTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'PUT',
        });
        
        const data = await response.json();
        
        if (data.success) {
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.completed = data.task.completed;
                renderTasks();
            }
        }
    } catch (error) {
        console.error('Error toggling task:', error);
        showError('Failed to update task');
    }
}

function renderTasks() {
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        emptyMessage.classList.remove('hidden');
    } else {
        emptyMessage.classList.add('hidden');
        
        tasks.forEach(task => {
            const taskItem = createTaskElement(task);
            taskList.appendChild(taskItem);
        });
    }
    
    updateStats();
}

function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    
    const date = new Date(task.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
    });
    
    li.innerHTML = `
        <div class="task-content">
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''}
                onchange="toggleTask(${task.id})"
            >
            <span class="task-text">${escapeHtml(task.task)}</span>
        </div>
        <span class="task-date">${formattedDate}</span>
        <button class="btn-delete" onclick="deleteTask(${task.id})">Delete</button>
    `;
    
    return li;
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    
    totalTasksEl.textContent = `Total: ${total}`;
    completedTasksEl.textContent = `Completed: ${completed}`;
}

function showError(message) {
    alert(message); 
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', init);
