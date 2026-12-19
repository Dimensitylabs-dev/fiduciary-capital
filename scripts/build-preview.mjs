// Builds a static, server-less copy of the site (./out) for previews and demos.
// The contact API route is moved aside during the build because static exports cannot run server code;
// the form shows a demo confirmation in this mode.
import { execSync } from "node:child_process";
import { existsSync, renameSync, rmSync } from "node:fs";

const api = "app/api";
const parked = ".api-parked";
if (existsSync(api)) renameSync(api, parked);
try {
  execSync("next build", {
    stdio: "inherit",
    env: { ...process.env, PREVIEW_EXPORT: "1", NEXT_PUBLIC_DEMO_MODE: "1" },
  });
  rmSync("out", { recursive: true, force: true });
  renameSync(".next-preview", "out");
  console.log("Static preview ready in ./out (serve it with: npx serve out)");
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}
