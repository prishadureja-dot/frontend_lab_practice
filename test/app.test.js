const test = require("node:test");
const assert = require("node:assert");
const { versionText } = require("../src/app");

test("version text is correct", () => {
  assert.strictEqual(versionText("abc"), "Backend version: abc");
});
