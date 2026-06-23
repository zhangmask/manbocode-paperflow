#!/usr/bin/env node
// postinstall.js - Fix @opentui/solid jsx-runtime after bun install
// This script finds @opentui/solid in node_modules/.bun and creates
// the missing jsx-runtime.js file that the package.json exports reference.

const fs = require("fs");
const path = require("path");

function fix() {
  const root = path.join(__dirname, "..");
  const bunDir = path.join(root, "node_modules", ".bun");
  if (!fs.existsSync(bunDir)) {
    console.log("fix-jsx-runtime: no .bun directory, skipping");
    return;
  }

  // Find @opentui+solid directories
  const entries = fs.readdirSync(bunDir).filter(e => e.startsWith("@opentui+solid@"));
  for (const entry of entries) {
    const solidDir = path.join(bunDir, entry, "node_modules", "@opentui", "solid");
    const pkgFile = path.join(solidDir, "package.json");
    const jsxFile = path.join(solidDir, "jsx-runtime.js");

    if (!fs.existsSync(pkgFile)) continue;

    // Check if jsx-runtime.js already exists and is correct
    if (fs.existsSync(jsxFile)) {
      const content = fs.readFileSync(jsxFile, "utf8");
      if (content.includes("solid-js/h")) {
        console.log("fix-jsx-runtime: " + entry + " already fixed");
        continue;
      }
    }

    // Create jsx-runtime.js that delegates to solid-js/h
    const jsxContent = `import h from 'solid-js/h';\n\nfunction Fragment(props) {\n  return props.children;\n}\nfunction jsx(type, props) {\n  return h(type, props);\n}\n\nexport { Fragment, jsx, jsx as jsxDEV, jsx as jsxs };\n`;
    fs.writeFileSync(jsxFile, jsxContent, "utf8");

    // Fix package.json exports to point to .js instead of .d.ts
    const pkg = JSON.parse(fs.readFileSync(pkgFile, "utf8"));
    let changed = false;
    if (pkg.exports && pkg.exports["./jsx-runtime"]) {
      const e = pkg.exports["./jsx-runtime"];
      if (typeof e === "string" && e.endsWith(".d.ts")) {
        pkg.exports["./jsx-runtime"] = { types: e, import: "./jsx-runtime.js" };
        changed = true;
      }
    }
    if (pkg.exports && pkg.exports["./jsx-dev-runtime"]) {
      const e = pkg.exports["./jsx-dev-runtime"];
      if (typeof e === "string" && e.endsWith(".d.ts")) {
        pkg.exports["./jsx-dev-runtime"] = { types: e, import: "./jsx-runtime.js" };
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + "\n", "utf8");
    }

    console.log("fix-jsx-runtime: fixed " + entry);
  }
}

try { fix(); } catch (e) { console.error("fix-jsx-runtime error:", e.message); }
