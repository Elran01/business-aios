// After `npx vite build`: puts the finished design into the kit (and the example).
import fs from "node:fs"
import path from "node:path"
const here = import.meta.dirname
const html = fs.readFileSync(path.join(here, "dist/index.html"), "utf8")
const [start, end] = html.split("/*DATA*/")
if (!end) throw new Error("dist/index.html has no /*DATA*/ mark")
const dash = html.replace('<html lang="en">', () => '<html lang="en" data-dashboard>').replace("<title>Visual</title>", () => "<title>Dashboard</title>")
  .replace('<script type="application/json" id="data">/*DATA*/</script>', () => '<script src="metrics/numbers.js"></script>')
if (!dash.includes("data-dashboard>") || !dash.includes("metrics/numbers.js")) throw new Error("couldn't make the dashboard")
for (const w of ["kit", "example"]) {
  const root = path.join(here, "..", w), v = path.join(root, ".claude/skills/visualize")
  fs.writeFileSync(path.join(v, "page-start.html"), start + "\n")
  fs.writeFileSync(path.join(v, "page-end.html"), "\n" + end)
  fs.writeFileSync(path.join(root, "dashboard.html"), dash)
}
console.log("Packed into kit and example")
