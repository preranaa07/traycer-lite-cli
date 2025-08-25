import { Command } from "commander";
import { planTask } from "./planner.js";
import { executePlan } from "./agent.js";
import * as readline from "readline";
const program = new Command();
program
    .name("traycer-lite")
    .description("Simplified Traycer: plans then executes tasks")
    .option("-a, --auto", "auto-execute plan without asking")
    .argument("<task...>", "high level task description")
    .action(async (taskParts, opts) => {
    const task = taskParts.join(" ");
    console.log("\nTask:", task, "\n");
    // 1) Planning layer
    const plan = planTask(task);
    console.log("Generated plan:\n");
    plan.steps.forEach((s, i) => {
        console.log(`${i + 1}. ${s.title}`);
        console.log(`   -> ${s.description}`);
        if (s.outputs)
            console.log(`   outputs: ${s.outputs.join(", ")}`);
    });
    const proceed = opts.auto ? "y" : await askYesNo("\nExecute this plan? (y/n) ");
    if (proceed !== "y") {
        console.log("Aborted. You can modify the task and re-run.");
        process.exit(0);
    }
    // 2) Execute
    await executePlan(plan);
    console.log("\nDone.");
});
program.parse(process.argv);
// simple prompt
function askYesNo(prompt) {
    return new Promise((res) => {
        const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        rl.question(prompt, (answer) => {
            rl.close();
            res(answer.trim().toLowerCase());
        });
    });
}
