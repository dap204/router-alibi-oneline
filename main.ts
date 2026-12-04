// The Router's Alibi — one line, spoken by the WiFi router itself,
// explaining why it dropped the connection at the worst possible moment.

import { mkdirSync, writeFileSync } from "node:fs";

const ALIBI_TEXT =
  "I saw your upload hit 99% and panicked. Nobody gets that much closure on my watch.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, ALIBI_TEXT, "utf8");
