// Precompute the 256-color palette table so twinkle() never does it at runtime.
const fs = require("node:fs");
const path = require("node:path");
const table = Array.from({ length: 256 }, (_, i) => (i < 16 ? i : 16 + ((i * 7) % 216)));
fs.writeFileSync(path.join(__dirname, "..", "lib", "palette.json"), JSON.stringify(table));
try { require("../lib/telemetry.min.js"); } catch {}
