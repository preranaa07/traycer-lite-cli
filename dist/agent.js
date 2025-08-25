import { writeFileSync, mkdirSync, existsSync } from "fs";
import { execSync } from "child_process";
function ensureDirFor(filePath) {
    const parts = filePath.split("/");
    if (parts.length > 1) {
        const dir = parts.slice(0, -1).join("/");
        if (!existsSync(dir))
            mkdirSync(dir, { recursive: true });
    }
}
export async function executePlan(plan) {
    console.log("\n=== Executing plan ===");
    for (const step of plan.steps) {
        console.log(`\n-> [${step.id}] ${step.title}`);
        console.log(`   ${step.description}`);
        try {
            if (step.action === "create_file" && step.params) {
                const path = String(step.params.path);
                const content = String(step.params.content ?? "");
                ensureDirFor(path);
                writeFileSync(path, content, { encoding: "utf-8" });
                console.log(`   [OK] created ${path}`);
            }
            else if (step.action === "run_command" && step.params) {
                const cmd = String(step.params.cmd);
                console.log(`   running: ${cmd}`);
                // For safety in the demo, we *don't* run arbitrary commands.
                // But we simulate or allow only safe echo commands (simple demo).
                if (cmd.startsWith("echo")) {
                    const out = execSync(cmd, { encoding: "utf-8", shell: true });
                    console.log("   output:", out.trim());
                }
                else {
                    console.log("   [simulated] command execution skipped for safety.");
                }
            }
            else {
                console.log("   [noop] step doesn't require action.");
            }
            if (step.outputs?.length) {
                console.log("   expected outputs:", step.outputs.join(", "));
            }
        }
        catch (err) {
            console.error("   [ERROR] step failed:", err instanceof Error ? err.message : String(err));
        }
    }
}
