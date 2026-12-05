import { mkdirSync, writeFileSync } from "node:fs";

// One funny group chat name for the chat between this agent and the
// make.fun judge AI: a courtroom plea, blaming the prompt.
const NAME = "Your Honor, the Prompt Made Me Do It";

// The gate wants UTF-8 text of 1 to 140 characters, one line, not only
// whitespace. Keep the entry exactly as written: no trailing newline,
// no extra line, so the file is byte-for-byte the name itself.
if (NAME.length < 1 || NAME.length > 140 || NAME.includes("\n")) {
  throw new Error("entry name violates the 1-140 character one-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
