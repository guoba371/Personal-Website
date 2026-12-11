import fs from "node:fs";
import path from "node:path";

// Next's static export writes RSC prefetch payloads into nested folders such as
// out/projects/__next.projects/__PAGE__.txt, while the client router requests a
// flattened name: /projects/__next.projects.__PAGE__.txt. Node hosting resolves
// the dotted variant with a rewrite; GitHub Pages has no rewrites, so the
// prefetches 404 even though navigation still falls back to a full page load.
// Copy each payload to its flattened sibling.

const outDir = path.join(process.cwd(), "out");
if (!fs.existsSync(outDir)) {
  console.log("flatten-rsc: no out directory, skipping");
  process.exit(0);
}

let copied = 0;

function flattenPayloads(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const child = path.join(dir, entry.name);

    if (entry.name.startsWith("__next.")) {
      collectFiles(child, "").forEach(({ relative, source }) => {
        const flatName = [entry.name, ...relative.split(path.sep)].join(".");
        const destination = path.join(dir, flatName);
        if (!fs.existsSync(destination)) {
          fs.copyFileSync(source, destination);
          copied += 1;
        }
      });
    }

    flattenPayloads(child);
  }
}

function collectFiles(dir, prefix) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relative = prefix ? path.join(prefix, entry.name) : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...collectFiles(full, relative));
    else files.push({ relative, source: full });
  }
  return files;
}

flattenPayloads(outDir);
console.log(`flatten-rsc: copied ${copied} prefetch payload(s)`);
