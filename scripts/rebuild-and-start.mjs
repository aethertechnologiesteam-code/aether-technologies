import { execSync, spawn } from "node:child_process";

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

console.log("building...");
execSync("npm run build", { stdio: "inherit" });

killPort(3000);
await new Promise((r) => setTimeout(r, 1500));

const child = spawn("npm", ["run", "start", "--", "-p", "3000"], {
  shell: true,
  stdio: ["ignore", "pipe", "pipe"],
});

child.stdout.on("data", (d) => process.stdout.write(d));
child.stderr.on("data", (d) => process.stderr.write(d));

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error("timeout waiting for server")), 90000);
  const onData = (d) => {
    const text = String(d);
    if (text.includes("Ready") || text.includes("started server")) {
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
