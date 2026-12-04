import { spawn } from "node:child_process";
import fs from "node:fs";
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
  throw new Error(`Timed out waiting for ${url} (last: ${lastErr})`);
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
      console.log("[runner] prod server ready on 3101");
    }
    if (mode === "dev" || mode === "both") {
      children.push(startServer(["dev", "--webpack", "-p", String(devPort), "-H", "127.0.0.1"], "next-dev"));
      await waitForHttp(`http://127.0.0.1:${devPort}/`, 60000);
      console.log("[runner] dev server ready on 3102");
    }

    const filter =
      process.env.PROBE_FILTER ||
      (mode === "prod" || mode === "verify" ? "prod-" : mode === "dev" ? "dev-" : "");
    const assertMode = process.env.PROBE_ASSERT || (mode === "verify" ? "1" : "0");

    const exitCode = await new Promise((resolve) => {
      const testProc = spawn(
        process.execPath,
        [PW_CLI, "test", "-c", "diagnosis/playwright.probe.config.cjs"],
        {
          cwd: process.cwd(),
          stdio: "inherit",
          env: {
            ...process.env,
            NODE_PATH: PW_MODULES,
            PW_MODULE_PATH: path.join(PW_MODULES, "playwright", "test.js"),
            PROBE_PROD_URL: `http://127.0.0.1:${prodPort}`,
            PROBE_DEV_URL: `http://127.0.0.1:${devPort}`,
            PROBE_FILTER: filter,
            PROBE_ASSERT: assertMode,
          },
        }
      );
      testProc.on("close", (code) => resolve(code ?? 1));
    });

    // Print summary table from results
    const runsDir = path.resolve(process.cwd(), "diagnosis", "runs");
    if (fs.existsSync(runsDir)) {
      console.log("\n=== PROBE SUMMARY TABLE ===");
      for (const dir of fs.readdirSync(runsDir).sort()) {
        const resPath = path.join(runsDir, dir, "result.json");
        if (!fs.existsSync(resPath)) continue;
        const r = JSON.parse(fs.readFileSync(resPath, "utf8"));
        const net = (r.network || []).map((n) => `${path.basename(new URL(n.url).pathname)}:${n.status}(${n.headers?.["accept-ranges"] || "-"},${n.encodedDataLength || 0}B${n.canceled ? ",CANCELED" : ""})`).join("; ");
        const evs = (r.probeDump?.events || []).filter((e) => e.event !== "timeupdate").slice(0, 12).map((e) => `${e.tsMs}ms:v${e.videoIdx}:${e.event}@${e.currentTime}s`).join(", ");
        console.log(`SCENARIO=${dir}`);
        console.log(`  freezes=${JSON.stringify(r.freezeWindows)}`);
        console.log(`  cls=${r.probeDump?.cls?.toFixed(4)} lcp=${r.probeDump?.lcp}ms playReject=${JSON.stringify(r.probeDump?.playRejections)} consoleErrs=${r.consoleErrors?.length}`);
        console.log(`  events=${evs}`);
        console.log(`  net=${net}`);
      }
    }

    process.exitCode = exitCode;
  } finally {
    for (const c of children) {
      try {
        c.kill("SIGTERM");
      } catch {}
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
