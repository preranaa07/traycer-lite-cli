Traycer Lite CLI

A lightweight CLI tool that takes a natural language task, generates a step-by-step plan, and executes it.
This is a minimal demo implementation for the assignment.

📌 Features

Accepts a task in plain English (e.g., echo hello).

Generates a structured plan (implementation.md).

Optionally executes the plan and produces outputs (e.g., README.md).

Runs fully from the command line.

🚀 Installation

Clone the repository:
git clone https://github.com/preranaa07/traycer-lite-cli.git

cd traycer-lite-cli

Install dependencies:
npm install

Build the TypeScript project:
npm run build

▶️ Usage

Run the CLI with a task prompt:
node dist/index.js "echo hello"

Example interaction:

Task: echo hello
Generated plan:

Analyze requirements

Design solution

Implement main code

Add basic test or run

Execute this plan? (y/n)

If you type y, the tool will generate:

implementation.md → a step-by-step design/implementation outline.

README.md → a task summary.

📂 Project Structure

traycer-lite-cli/
│── src/
│ ├── index.ts # CLI entrypoint
│ ├── planner.ts # Plan generation logic
│ └── agent.ts # Executes generated plans
│
│── dist/ # Compiled JavaScript output
│── implementation.md # Auto-generated implementation notes
│── README.md # Project documentation
│── package.json

📸 Demo Video

https://drive.google.com/file/d/1SUmyQpecgw9vq82OsEpRIaVz9Sl-GcHR/view?usp=sharing

🔗 Submission


Codebase URL: https://github.com/preranaa07/traycer-lite-cli.git

Demo Video URL: https://drive.google.com/file/d/1SUmyQpecgw9vq82OsEpRIaVz9Sl-GcHR/view?usp=sharing
