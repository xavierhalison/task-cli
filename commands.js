const { loadTasks, saveTasks } = require('./storage');

function add(description) {
  const tasks = loadTasks();
  const id = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
  const now = new Date().toISOString();
  tasks.push({ id, description, status: 'todo', createdAt: now, updatedAt: now });
  saveTasks(tasks);
  console.log(`Task added successfully (ID: ${id})`);
}

function update(id, description) {
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);
  if (!task) {
    console.error(`Task with ID ${id} not found`);
    process.exit(1);
  }
  task.description = description;
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log(`Task ${id} updated successfully`);
}

function deleteTask(id) {
  const tasks = loadTasks();
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) {
    console.error(`Task with ID ${id} not found`);
    process.exit(1);
  }
  tasks.splice(index, 1);
  saveTasks(tasks);
  console.log(`Task ${id} deleted successfully`);
}

function mark(id, status) {
  const valid = ['todo', 'in-progress', 'done'];
  if (!valid.includes(status)) {
    console.error(`Invalid status "${status}". Use: ${valid.join(', ')}`);
    process.exit(1);
  }
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);
  if (!task) {
    console.error(`Task with ID ${id} not found`);
    process.exit(1);
  }
  task.status = status;
  task.updatedAt = new Date().toISOString();
  saveTasks(tasks);
  console.log(`Task ${id} marked as ${status}`);
}

function list(filter) {
  const tasks = loadTasks();
  const filtered = filter ? tasks.filter(t => t.status === filter) : tasks;
  if (filtered.length === 0) {
    console.log('No tasks found');
    return;
  }
  for (const t of filtered) {
    console.log(`[${t.id}] ${t.description} (${t.status})`);
  }
}

module.exports = { add, update, deleteTask, mark, list };
