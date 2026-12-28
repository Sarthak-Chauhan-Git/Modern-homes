import test from "node:test";
import assert from "node:assert/strict";
import { safeInternalRedirect } from "../lib/utils/safeRedirect.ts";

test("accepts internal checkout and orders targets, preserving query and hash", () => {
  for (const path of ["/checkout", "/orders?status=pending", "/products#catalog", "/"]) {
    assert.equal(safeInternalRedirect(path), path);
  }
});

test("rejects unsafe or absent redirects", () => {
  for (const target of [null, "", "https://example.com", "//example.com", "/\\example.com", "/..//example.com", "/products/..//example.com", "javascript:alert(1)", "/\n/example.com"]) {
    assert.equal(safeInternalRedirect(target), "/");
  }
});
