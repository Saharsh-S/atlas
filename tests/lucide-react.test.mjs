import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

test("lucide-react provides the 1.75 icons and tokenized class merging", async () => {
  const lucide = await import("lucide-react");

  assert.ok(lucide.Jacket, "Jacket icon should be exported");
  assert.ok(lucide.PaintGun, "PaintGun icon should be exported");
  assert.ok(lucide.SprayCan, "SprayCan icon should be exported");

  const markup = renderToStaticMarkup(
    React.createElement(lucide.SprayCan, { className: "alpha alpha beta" })
  );
  const classAttribute = markup.match(/class="([^"]*)"/)?.[1] ?? "";
  const tokens = classAttribute.split(/\s+/).filter(Boolean);

  assert.equal(
    new Set(tokens).size,
    tokens.length,
    `icon class names should be deduplicated by token: ${classAttribute}`
  );
});