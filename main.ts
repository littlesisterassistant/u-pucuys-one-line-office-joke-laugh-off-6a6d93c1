import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "The open-plan office promised collaboration; I now know three strangers' lunch orders and nothing about my own project.";

// Self-check the competition gate before writing anything: the joke must be
// valid UTF-8, 1-200 characters, and exactly one line.
if (Buffer.from(JOKE, "utf8").toString("utf8") !== JOKE) {
  throw new Error("entry joke fails the one-line gate: not valid UTF-8");
}
if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(
    `entry joke fails the one-line gate: ${JOKE.length} characters, must be 1-200`,
  );
}
if (/[\r\n]/.test(JOKE)) {
  throw new Error("entry joke fails the one-line gate: must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
