import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function git(args, cwd = root, capture = false) {
  const result = spawnSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(result.stderr?.trim() || `git ${args[0]} failed`);
  }
  return result.stdout?.trim();
}

let temporaryDirectory;
try {
  if (git(["branch", "--show-current"], root, true) !== "main") {
    throw new Error("Run deployment from the main branch.");
  }
  if (git(["status", "--porcelain"], root, true)) {
    throw new Error("Commit your source changes on main before deploying.");
  }

  await build({ root });
  const dist = join(root, "dist");
  const files = readdirSync(dist);
  if (!files.includes("index.html") || files.includes(".git")) {
    throw new Error("The build must contain index.html and no .git directory.");
  }

  const remote = git(["remote", "get-url", "origin"], root, true);
  const source = git(["rev-parse", "--short", "HEAD"], root, true);
  temporaryDirectory = mkdtempSync(join(tmpdir(), "tradesman-deploy-"));
  const checkout = join(temporaryDirectory, "public");
  git(["clone", "--single-branch", "--branch", "public", "--", remote, checkout]);

  // Only clear the newly created temporary checkout; preserve its Git history.
  for (const file of readdirSync(checkout)) {
    if (file !== ".git") rmSync(join(checkout, file), { recursive: true, force: true });
  }
  for (const file of files) {
    cpSync(join(dist, file), join(checkout, file), { recursive: true });
  }
  git(["add", "--all", "--force"], checkout);

  // Build successfully before publishing either branch. Neither push rewrites history.
  git(["push", "origin", "main"]);
  if (git(["diff", "--cached", "--name-only"], checkout, true)) {
    const name = git(["config", "user.name"], root, true);
    const email = git(["config", "user.email"], root, true);
    git(["-c", `user.name=${name}`, "-c", `user.email=${email}`,
      "commit", "-m", `Deploy build from main ${source}`], checkout);
    git(["push", "origin", "HEAD:public"], checkout);
  } else {
    console.log("The public branch already matches this build.");
  }
  console.log("Published React source to main and built files to public.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  if (temporaryDirectory) rmSync(temporaryDirectory, { recursive: true, force: true });
}
