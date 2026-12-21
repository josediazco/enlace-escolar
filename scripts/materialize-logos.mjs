import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const logosDir = join(dirname(fileURLToPath(import.meta.url)), "../public/logos");
const names = ["supereduc.png", "agencia.png", "unicef-agora.png"];

for (const name of names) {
  const encoded = readFileSync(join(logosDir, `${name}.b64`), "utf8").trim();
  writeFileSync(join(logosDir, name), Buffer.from(encoded, "base64"));
}
