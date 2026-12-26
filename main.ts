// One pass over the bytes: squeeze blank runs, trim lines, keep newlines.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const input = readFileSync("/input/" + name);
const out = Buffer.allocUnsafe(input.length);
let o = 0;
let state = 0;
for (let i = 0; i < input.length; i++) {
  const b = input[i];
  if (b === 32 || b === 9) {
    if (state === 1) state = 2;
  } else if (b === 10) {
    state = 0;
    out[o++] = 10;
  } else {
    if (state === 2) out[o++] = 32;
    state = 1;
    out[o++] = b;
  }
}
writeFileSync("/output/" + name.slice(0, -3) + ".out", out.subarray(0, o));
