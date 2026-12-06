import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH $1,080 by tomorrow. ETH has already halved to $1,365 in the crash, and the bounce is running on fumes: ETF outflows are still draining, forced liquidations keep hitting as $1,200 breaks, and dip buyers stepped aside after Friday's $40,833 Bitcoin low. With weekend liquidity thin, each sell wave gaps lower instead of finding bids. Invalidation: an hourly close back above $1,500 on rising volume.";

if (ENTRY.length > 600) {
  throw new Error(`Entry too long: ${ENTRY.length} chars (limit 600)`);
}
if (ENTRY.length < 1) {
  throw new Error("Entry must not be empty");
}

// The judge brief needs three things in the text: a price call, a thesis, and
// an invalidation level. Check the call and the invalidation are actually there.
const priceMatch = ENTRY.match(/\$([\d,]+(?:\.\d+)?)/);
if (!priceMatch) {
  throw new Error("Entry must name a USD price for ETH tomorrow");
}
const target = Number(priceMatch[1].replace(/,/g, ""));
if (!Number.isFinite(target) || target <= 0) {
  throw new Error(`Entry price must be a positive number, got ${priceMatch[1]}`);
}
if (!ENTRY.includes("Invalidation:")) {
  throw new Error("Entry must state its invalidation level");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
console.log(`Wrote entry.txt (${ENTRY.length} chars)`);
