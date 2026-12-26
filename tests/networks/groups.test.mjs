import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildGroups } from "../../scripts/networks/groups.mjs";

const registered = new Map([["AS1", "Acme"], ["AS2", "Acme"], ["AS3", "Other"], ["AS4", "Acme Cloud"]]);

test("groups: listed and same-name ASNs count as one company", () => {
  const g = buildGroups({ Big: ["AS3", "AS4"] }, registered, { AS2: 9, AS1: 1 });
  assert.deepEqual(g.merge({ AS1: 2, AS2: 3, AS3: 4, AS4: 5, AS5: 1 }), { AS2: 5, AS3: 9, AS5: 1 });
  assert.equal(g.name("AS3"), "Big");
});

test("groups: no ASN is listed twice", () => {
  const listed = JSON.parse(readFileSync(new URL("../../data/networks/provider-groups.json", import.meta.url), "utf-8"));
  const all = Object.values(listed).flat();
  assert.equal(new Set(all).size, all.length);
});
