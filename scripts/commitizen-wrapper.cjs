#!/usr/bin/env node

const { spawn } = require("child_process");

// Set environment variable to indicate Commitizen is being used
process.env.COMMITIZEN_ACTIVE = "true";
process.env.NPM_RUN_COMMIT = "true";

// Run the actual git-cz command
const gitCzProcess = spawn("git-cz", process.argv.slice(2), {
  stdio: "inherit",
  env: { ...process.env, COMMITIZEN_ACTIVE: "true", NPM_RUN_COMMIT: "true" },
});

gitCzProcess.on("exit", (code) => {
  process.exit(code);
});
