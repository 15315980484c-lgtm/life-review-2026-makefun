import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("line is non-empty", () => {
  assert.ok(LINE.trim().length > 0);
});

test("line length is 1-200 characters", () => {
  assert.ok(LINE.length >= 1 && LINE.length <= 200, `length was ${LINE.length}`);
});

test("line is a single line", () => {
  assert.ok(!LINE.includes("\n"));
  assert.ok(!LINE.includes("\r"));
});
