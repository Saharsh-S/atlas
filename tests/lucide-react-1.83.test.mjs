import { test } from "node:test";
import assert from "node:assert/strict";

// lucide-react 1.83.0 adds the icon resources below and drops several lab
// icons. Only the added resources and the icons already imported by this
// repository are relevant here; the dropped lab icons are not used anywhere.
test("lucide-react 1.83 exposes the new icons and keeps existing icon imports", async () => {
  const lucide = await import("lucide-react");

  const addedIn183 = [
    "MailSend",
    "StairsArrowDownLeft",
    "StairsArrowUpRight",
    "SquareTextAlignBottomCenter",
    "SquareTextAlignBottomLeft",
    "SquareTextAlignBottomRight",
    "ChevronsDownUpOffset",
    "ChevronsRightLeftOffset",
    "BoxingGlove",
    "Balcony",
  ];
  for (const name of addedIn183) {
    assert.ok(lucide[name], `${name} should be exported by lucide-react 1.83.0`);
  }

  const usedByApp = [
    "LayoutDashboard",
    "Search",
    "FileText",
    "Bot",
    "Settings",
    "Zap",
    "ArrowRight",
    "Brain",
    "TrendingUp",
    "Target",
    "ChevronRight",
    "Check",
    "ArrowUpRight",
    "Plus",
    "Globe",
    "Building2",
    "ChevronDown",
    "Loader2",
    "AlertTriangle",
    "Users",
    "MessageSquare",
    "ArrowLeft",
    "Shield",
    "Server",
    "Sliders",
  ];
  for (const name of usedByApp) {
    assert.ok(lucide[name], `${name} should remain exported so app imports resolve`);
  }
});
