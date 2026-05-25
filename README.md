# task-cli

A CLI todo list app that stores tasks in a local JSON file. No external dependencies — uses only Node.js built-in modules.

## Usage

```bash
# Add a task
task-cli add "Buy groceries"

# Update a task
task-cli update 1 "Buy groceries and cook dinner"

# Delete a task
task-cli delete 1

# Mark task status
task-cli mark-in-progress 1
task-cli mark-done 1

# List tasks
task-cli list
task-cli list done
task-cli list todo
task-cli list in-progress
```

## Install (optional)

```bash
npm link
```

Then use `task-cli` directly from anywhere.

## Storage

Tasks are persisted in `todos.json` alongside the script.
