import { test } from "node:test";
import assert from "node:assert/strict";

// lucide-react 1.87.0 adds the icon resources below and merges the
// square-split icons into the square-axis icons. The repository does not import
// any square-split icon, so this test guards the renamed exports and every icon
// the application imports directly.
test("lucide-react 1.87 exposes the new icons and keeps app icon imports", async () => {
  const lucide = await import("lucide-react");

  const addedIn187 = [
    "UserRoundStethoscope",
    "RectangleVerticalArrowDown",
    "HandsFolded",
    "HousePlusCenter",
    "BugStop",
    "BugX",
    "GridLinesHorizontal",
    "GridLinesVertical",
  ];
  for (const name of addedIn187) {
    assert.ok(lucide[name], `${name} should be exported by lucide-react 1.87.0`);
  }

  // The square-split icons were merged into the square-axis icons. The old
  // names remain as aliases, but they now render the corresponding axis icon.
  assert.equal(
    lucide.SquareSplitHorizontal,
    lucide.SquareAxisVertical,
    "SquareSplitHorizontal should alias SquareAxisVertical after the merge"
  );
  assert.equal(
    lucide.SquareSplitVertical,
    lucide.SquareAxisHorizontal,
    "SquareSplitVertical should alias SquareAxisHorizontal after the merge"
  );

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
