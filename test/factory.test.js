const test = require("node:test");
const assert = require("node:assert");
const { planBuildQueue } = require("../src/factory");

test("nice orders are built first, then by volume", () => {
  const queue = planBuildQueue([
    { toy: "robot", specVersion: "2.1.0", nice: true },
    { toy: "robot", specVersion: "2.0.3", nice: true },
    { toy: "coal", specVersion: "2.0.0", nice: false },
    { toy: "kite", specVersion: "2.2.0", nice: true },
  ]);
  assert.deepStrictEqual(queue.map((r) => r.toy), ["robot", "kite", "coal"]);
});

test("orders on an unsupported spec are dropped", () => {
  const queue = planBuildQueue([{ toy: "drone", specVersion: "3.0.0", nice: true }]);
  assert.deepStrictEqual(queue, []);
});
