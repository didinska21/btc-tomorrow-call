// The embedded CALL constant is the entry text written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Tomorrow BTC rallies to $49,000 as reclaiming $48,000 triggers short-covering and fresh spot ETF inflows; the call is dead on a daily close below $46,800.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
