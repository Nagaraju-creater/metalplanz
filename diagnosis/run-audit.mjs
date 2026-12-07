import { spawn } from "node:child_process";
import path from "node:path";

const PW_CLI =
  process.env.PW_CLI_PATH ||
  "C:\\Users\\sgsqa4\\AppData\\Local\\npm-cache\\_npx\\e41f203b7505f1fb\\node_modules\\playwright\\cli.js";
const PW_MODULES = path.dirname(path.dirname(PW_CLI));

async function waitForHttp(url, timeoutMs = 45000) {
  const start = Date.now();
  let lastErr = "";
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status < 500) return true;
      lastErr = `HTTP ${res.status}`;
    } catch (e) {
      lastErr = e instanceof Error ? e.message : String(e);
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}: ${lastErr}`);
}

function startServer(args, label) {
  const nextBin = path.resolve(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const child = spawn(process.execPath, [nextBin, ...args], {
    cwd: process.cwd(),
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env },
  });
  child.stdout.on("data", (d) => process.stdout.write(`[${label}] ${d}`));
  child.stderr.on("data", (d) => process.stderr.write(`[${label}:err] ${d}`));
  return child;
}

async function main() {
  const mode = process.argv[2] || "both"; // prod | dev | both | verify
  const prodPort = 3101;
  const devPort = 3102;
  const children = [];

  try {
    if (mode === "prod" || mode === "both" || mode === "verify") {
      children.push(startServer(["start", "-p", String(prodPort), "-H", "127.0.0.1"], "next-start"));
      await waitForHttp(`http://127.0.0.1:${prodPort}/`);
    }
    if (mode === "dev" || mode === "both") {
      children.push(startServer(["dev", "--webpack", "-p", String(devPort), "-H", "127.0.0.1"], "next-dev"));
      await waitForHttp(`http://127.0.0.1:${devPort}/`, 60000);
    }

    const exitCode = await new Promise((resolve) => {
      const proc = spawn(
        process.execPath,
        [PW_CLI, "test", "-c", "diagnosis/playwright.audit.config.cjs"],
        {
          cwd: process.cwd(),
          stdio: "inherit",
          env: {
            ...process.env,
            NODE_PATH: PW_MODULES,
            PW_MODULE_PATH: path.join(PW_MODULES, "playwright", "test.js"),
            AUDIT_PROD_URL: `http://127.0.0.1:${prodPort}`,
            AUDIT_DEV_URL: `http://127.0.0.1:${devPort}`,
            AUDIT_SERVER:
              process.env.AUDIT_SERVER ??
              (mode === "verify" || mode === "prod" ? "prod" : mode === "dev" ? "dev" : ""),
            AUDIT_OUT_DIR:
              process.env.AUDIT_OUT_DIR || (mode === "verify" ? "audit-after" : "audit-before"),
            AUDIT_ASSERT:
              process.env.AUDIT_ASSERT ?? (mode === "verify" ? "1" : "0"),
          },
        }
      );
      proc.on("close", (code) => resolve(code ?? 1));
    });

    process.exitCode = exitCode;
  } finally {
    for (const c of children) {
      try {
        c.kill("SIGKILL");
      } catch {}
    }
    setTimeout(() => process.exit(process.exitCode ?? 0), 200);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
