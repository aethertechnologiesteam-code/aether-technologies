import { execSync, spawn } from "node:child_process";
import fs from "node:fs";

function killPort(port) {
  try {
    const out = execSync(
      `powershell -NoProfile -Command "Get-NetTCPConnection -LocalPort ${port} -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique"`,
      { encoding: "utf8" },
    );
    for (const pid of out.split(/\s+/).filter(Boolean)) {
      try {
        execSync(`taskkill /PID ${pid} /F`, { stdio: "ignore" });
        console.log("killed", pid);
      } catch {
        /* ignore */
      }
    }
  } catch {
    console.log("no listeners on", port);
  }
}

killPort(3000);
await new Promise((r) => setTimeout(r, 1500));

if (fs.existsSync(".next")) {
  const bak = `.next-bak-${Date.now()}`;
  try {
    fs.renameSync(".next", bak);
    console.log("renamed .next ->", bak);
    try {
      fs.rmSync(bak, { recursive: true, force: true });
      console.log("removed bak");
    } catch (e) {
      console.log("bak leftover ok:", e.message);
    }
  } catch (e) {
    console.log("rename failed:", e.message);
    execSync("cmd /c rmdir /s /q .next", { stdio: "inherit" });
  }
}

console.log("building...");
execSync("npm run build", { stdio: "inherit" });

const child = spawn("npm", ["run", "start", "--", "-p", "3000"], {
  shell: true,
  stdio: ["ignore", "pipe", "pipe"],
});
child.stdout.on("data", (d) => process.stdout.write(d));
child.stderr.on("data", (d) => process.stderr.write(d));

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error("timeout")), 90000);
  const onData = (d) => {
    if (String(d).includes("Ready") || String(d).includes("started server")) {
      clearTimeout(timer);
      resolve();
    }
  };
  child.stdout.on("data", onData);
  child.stderr.on("data", onData);
  child.on("exit", (code) => {
    clearTimeout(timer);
    reject(new Error(`server exited ${code}`));
  });
});

console.log("SERVER_READY");
await new Promise(() => {});
