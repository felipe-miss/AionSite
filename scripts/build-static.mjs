import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

// Local-only parts of the app that must never reach the static export
// published to Hostinger: the file-based API and the admin panel.
// Backup folders start with "_" so the App Router treats them as private.
const localOnlyDirs = [
  { dir: path.join(rootDir, "app", "api"), backup: path.join(rootDir, "app", "__api_static_backup__") },
  { dir: path.join(rootDir, "app", "admin"), backup: path.join(rootDir, "app", "__admin_static_backup__") },
];

function restore({ dir, backup }) {
  if (!existsSync(backup)) return;
  if (!existsSync(dir)) {
    cpSync(backup, dir, { recursive: true });
  }
  rmSync(backup, { recursive: true, force: true });
}

// Recover from a previous run that was interrupted before restoring.
localOnlyDirs.forEach(restore);

const moved = [];
let exitCode = 1;

try {
  for (const entry of localOnlyDirs) {
    if (existsSync(entry.dir)) {
      cpSync(entry.dir, entry.backup, { recursive: true });
      rmSync(entry.dir, { recursive: true, force: true });
      moved.push(entry);
    }
  }

  const result = spawnSync(npmCommand, ["run", "build"], {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: {
      ...process.env,
      NEXT_STATIC_EXPORT: "true",
    },
  });

  if (result.error) {
    throw result.error;
  }

  exitCode = result.status ?? 1;
  if (exitCode === 0) {
    const routes = spawnSync(process.execPath, [path.join(rootDir, "node_modules", "tsx", "dist", "cli.mjs"), "scripts/apply-page-routes.ts"], { stdio: "inherit" });
    exitCode = routes.status ?? 1;
  }

  if (exitCode === 0 && existsSync(path.join(rootDir, "out", "admin"))) {
    console.error("build-static: out/admin exists after the static build; the admin panel must not be published.");
    exitCode = 1;
  }
} finally {
  moved.forEach(restore);
}

process.exit(exitCode);
