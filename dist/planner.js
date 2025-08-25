/**
 * Very simple heuristic planner. Splits the task into subgoals.
 * Replace this with a real LLM call for better plans.
 */
export function planTask(task) {
    const steps = [];
    // Heuristics for common patterns
    if (/create|scaffold|new project|init/i.test(task)) {
        steps.push({
            id: "init",
            title: "Initialize project",
            description: "Create package.json and tsconfig, install minimal deps",
            action: "run_command",
            params: { cmd: 'echo "npm init -y && npm i --save-dev typescript ts-node" (simulate)' },
            outputs: ["package.json", "tsconfig.json"],
        });
        steps.push({
            id: "add-src",
            title: "Scaffold src and sample file",
            description: "Create src/index.ts with a sample function and README",
            action: "create_file",
            params: {
                path: "src/index.ts",
                content: `export function hello() { return "Hello from traycer-lite"; }\nconsole.log(hello());\n`,
            },
            outputs: ["src/index.ts"],
        });
    }
    else {
        // Generic: break the task sentence into 2-5 steps
        steps.push({
            id: "analyze",
            title: "Analyze requirements",
            description: `Summarize main goals from: "${task}"`,
            action: "noop",
            outputs: [],
        });
        steps.push({
            id: "design",
            title: "Design solution",
            description: "Produce a small design: components, files, or functions",
            action: "noop",
            outputs: [],
        });
        steps.push({
            id: "implement",
            title: "Implement main code",
            description: "Create placeholder implementation files or code stubs",
            action: "create_file",
            params: {
                path: "implementation.md",
                content: `Planned implementation for task: ${task}\n\n- step1: ...\n- step2: ...\n`,
            },
            outputs: ["implementation.md"],
        });
        steps.push({
            id: "test",
            title: "Add basic test or run",
            description: "Add a small smoke check or README with run commands",
            action: "create_file",
            params: {
                path: "README.md",
                content: `# Plan for task\n\nTask: ${task}\n\nFollow the plan in implementation.md\n`,
            },
            outputs: ["README.md"],
        });
    }
    return { task, steps };
}
