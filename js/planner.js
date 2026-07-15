// planner.js — Interactive Academic Planner
// Demonstrates: arrays & functions, event handling, DOM manipulation,
// dynamic content updates, and simple client-side persistence.

(function () {
  'use strict';

  var STORAGE_KEY = 'cos106_academic_tasks';

  /** @type {Array<{id:number, name:string, due:string, priority:string, done:boolean}>} */
  var tasks = [];

  // ---------- Persistence ----------

  function loadTasks() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      tasks = raw ? JSON.parse(raw) : [];
    } catch (e) {
      tasks = [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  // ---------- Helpers ----------

  function formatDate(iso) {
    if (!iso) return '—';
    var d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function makeId() {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  // ---------- Rendering ----------

  function render() {
    var tbody = document.getElementById('task-list');
    var table = document.getElementById('ledger');
    var empty = document.getElementById('empty-state');

    tbody.innerHTML = '';

    if (tasks.length === 0) {
      table.hidden = true;
      empty.hidden = false;
      return;
    }

    table.hidden = false;
    empty.hidden = true;

    // Sort: pending tasks first, then by due date
    var sorted = tasks.slice().sort(function (a, b) {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return (a.due || '9999').localeCompare(b.due || '9999');
    });

    sorted.forEach(function (task) {
      var tr = document.createElement('tr');
      tr.className = task.done ? 'completed' : '';
      tr.dataset.id = task.id;

      var tdName = document.createElement('td');
      tdName.className = 'task-name';
      tdName.textContent = task.name;

      var tdDue = document.createElement('td');
      tdDue.textContent = formatDate(task.due);

      var tdPriority = document.createElement('td');
      tdPriority.textContent = task.priority;

      var tdStatus = document.createElement('td');
      var pill = document.createElement('span');
      pill.className = 'status-pill ' + (task.done ? 'done' : 'pending');
      pill.textContent = task.done ? 'Completed' : 'Pending';
      tdStatus.appendChild(pill);

      var tdActions = document.createElement('td');
      tdActions.className = 'row-actions';

      var toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.textContent = task.done ? 'Mark pending' : 'Mark complete';
      toggleBtn.addEventListener('click', function () { toggleTask(task.id); });

      var deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'danger';
      deleteBtn.textContent = 'Delete';
      deleteBtn.addEventListener('click', function () { deleteTask(task.id); });

      tdActions.appendChild(toggleBtn);
      tdActions.appendChild(deleteBtn);

      tr.appendChild(tdName);
      tr.appendChild(tdDue);
      tr.appendChild(tdPriority);
      tr.appendChild(tdStatus);
      tr.appendChild(tdActions);

      tbody.appendChild(tr);
    });
  }

  // ---------- Task operations ----------

  function addTask(name, due, priority) {
    tasks.push({ id: makeId(), name: name, due: due, priority: priority, done: false });
    saveTasks();
    render();
  }

  function toggleTask(id) {
    var task = tasks.find(function (t) { return t.id === id; });
    if (task) {
      task.done = !task.done;
      saveTasks();
      render();
    }
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (t) { return t.id !== id; });
    saveTasks();
    render();
  }

  // ---------- Form handling ----------

  function handleSubmit(event) {
    event.preventDefault();

    var nameInput = document.getElementById('task-name');
    var dueInput = document.getElementById('task-due');
    var priorityInput = document.getElementById('task-priority');
    var errorEl = document.getElementById('task-error');

    var name = nameInput.value.trim();

    if (name.length < 2) {
      errorEl.textContent = 'Please enter a task name of at least 2 characters.';
      nameInput.focus();
      return;
    }

    errorEl.textContent = '';
    addTask(name, dueInput.value, priorityInput.value);

    nameInput.value = '';
    dueInput.value = '';
    priorityInput.value = 'Medium';
    nameInput.focus();
  }

  // ---------- Init ----------

  document.addEventListener('DOMContentLoaded', function () {
    loadTasks();
    render();

    var form = document.getElementById('task-form');
    if (form) form.addEventListener('submit', handleSubmit);
  });
})();
