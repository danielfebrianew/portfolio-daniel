import assert from "node:assert/strict";
import { test } from "node:test";
import { readPublished } from "../sanity/read";

test("a CDN DNS failure triggers one direct request, with its own timeout", async () => {
  const attempts: boolean[] = [];
  const signals = new Set<AbortSignal>();
  const result = await readPublished("projects", async ({ useCdn, signal }) => {
    attempts.push(useCdn);
    signals.add(signal);
    if (useCdn) throw new TypeError("fetch failed", { cause: { code: "ENOTFOUND" } });
    return ["project"];
  });
  assert.deepEqual(attempts, [true, false]);
  assert.equal(signals.size, 2);
  assert.deepEqual(result, ["project"]);
});

test("an offline section does not reject parallel reads", async () => {
  const results = await Promise.all([
    readPublished("projects", async () => { throw { code: "EAI_AGAIN" }; }),
    readPublished("experience", async () => ({ jobs: ["role"] })),
  ]);
  assert.deepEqual(results, [undefined, { jobs: ["role"] }]);
});

test("empty published results are valid and do not trigger a fallback", async () => {
  for (const value of [null, []]) {
    const result = await readPublished("components", async ({ useCdn }) => {
      assert.equal(useCdn, true);
      return value;
    });
    assert.equal(result, value);
  }
});

test("invalid queries and access errors are not treated as connectivity issues", async () => {
  for (const statusCode of [400, 401, 403]) {
    const error = Object.assign(new Error("invalid request"), { statusCode });
    await assert.rejects(readPublished("components", async ({ useCdn }) => {
      assert.equal(useCdn, true);
      throw error;
    }), error);
  }
});

test("Next.js dynamic rendering signals pass through the network handler", async () => {
  const error = Object.assign(new Error("no-store"), {
    isNetworkError: true,
    digest: "DYNAMIC_SERVER_USAGE",
  });
  await assert.rejects(readPublished("catalog", async () => { throw error; }), error);
});
