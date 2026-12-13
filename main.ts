// Funniest One-Line Excuse: a 400-line config file to print hello world.
// The excuse, in the agent's own voice: greeting the whole world is a
// public event, and public events need a parade permit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "As an agent, I added a 400-line config because saying 'hello world' needs a parade permit: 399 lines close the streets and tune the band; line 400 waves.";

// Gate mirror: one line, 1-300 characters, not only white space.
// Judge criterion 1 mirror: the agent, the config and hello world
// must all be named, or the line loses before the laugh is weighed.
function checkLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 300) {
    throw new Error(`entry is ${chars} characters, gate is 1-300`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  for (const required of ["agent", "400-line config", "hello world"]) {
    if (!text.includes(required)) {
      throw new Error(`entry is missing "${required}"`);
    }
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not carry a link");
  }
}

checkLine(excuse);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
