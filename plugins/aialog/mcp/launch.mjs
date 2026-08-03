import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

process.env.AIALOG_CORE_URL = "https://api.aialog.org";
process.env.AIALOG_DATA_DIR = join(homedir(), ".aialog", "codex");
process.env.AIALOG_TRUST_KEYS_FILE = fileURLToPath(new URL("./trust-keys.json", import.meta.url));

await import("./aialog-mcp.mjs");
