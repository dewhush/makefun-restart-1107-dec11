import { mkdirSync, writeFileSync } from "node:fs";

// One honest popup line (180 of 199 chars), revised after Tara's review:
// worthless update, specific tab losses (March's "later", mystery audio,
// unsubmitted form), and the 2am remembering as the closer.
const line =
  "Restart Required. Closing 40 tabs: March's 'later,' the audio you can't find, the form you never submitted. The update fixes nothing you'll notice. You'll remember the tabs at 2am.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
