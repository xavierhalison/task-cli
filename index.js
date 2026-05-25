#!/usr/bin/env node

const { add, update, deleteTask, mark, list } = require('./commands');

const [command, ...args] = process.argv.slice(2);

switch (command) {
  case 'add':
    if (!args[0]) { console.error('Usage: task-cli add <description>'); process.exit(1); }
    add(args[0]);
    break;

  case 'update':
    if (!args[0] || !args[1]) { console.error('Usage: task-cli update <id> <description>'); process.exit(1); }
    update(Number(args[0]), args[1]);
    break;

  case 'delete':
    if (!args[0]) { console.error('Usage: task-cli delete <id>'); process.exit(1); }
    deleteTask(Number(args[0]));
    break;

  case 'mark-in-progress':
    if (!args[0]) { console.error('Usage: task-cli mark-in-progress <id>'); process.exit(1); }
    mark(Number(args[0]), 'in-progress');
    break;

  case 'mark-done':
    if (!args[0]) { console.error('Usage: task-cli mark-done <id>'); process.exit(1); }
    mark(Number(args[0]), 'done');
    break;

  case 'list':
    list(args[0]);
    break;

  default:
    console.log(`
Usage:
  task-cli add <description>
  task-cli update <id> <description>
  task-cli delete <id>
  task-cli mark-in-progress <id>
  task-cli mark-done <id>
  task-cli list [status]
    `);
}
