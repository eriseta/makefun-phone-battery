// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const first = "3% left: you scrolled till 2 a.m. at full brightness, so I'm ";
const second = "taking your 6 a.m. alarm down with me.";

writeFileSync(`${out}/entry.txt`, first + second);
