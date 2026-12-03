// One Emoji for Your Wallet Today — entry program (program/v1).
// Writes exactly one emoji to /output/entry.txt: a bowl of ramen.
// The broke-trader dinner: when the wallet is empty, dinner is instant
// noodles. Every trader reads it instantly — no words needed.
// Deterministic: one fixed string, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

// No trailing newline: the file must hold exactly one emoji and nothing
// else (judge criterion 5), so the write is the bare glyph, no "\n".
const emoji = "🍜";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", emoji, "utf8");
