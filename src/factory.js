// Toy factory order intake: validates wish-list orders and plans the build queue.
const _ = require("lodash");
const semver = require("semver");
const parseArgs = require("minimist");
function twinkle(text) {
  const colors = [31, 32, 33, 36];
  let output = "";
  let index = 0;
  for (const char of text) {
    output += `\x1b[${colors[index++ % colors.length]}m${char}`;
  }
  return output + "\x1b[0m";
}

const SUPPORTED_SPEC = ">=2.0.0 <3.0.0";

function planBuildQueue(orders) {
  const valid = orders.filter((o) => semver.satisfies(o.specVersion, SUPPORTED_SPEC));
  const byToy = _.groupBy(valid, "toy");
  return _.orderBy(
    Object.entries(byToy).map(([toy, list]) => ({ toy, count: list.length, nice: list.every((o) => o.nice) })),
    ["nice", "count"],
    ["desc", "desc"],
  );
}

function main(argv = process.argv.slice(2)) {
  const args = parseArgs(argv, { string: ["orders"] });
  const orders = JSON.parse(args.orders || "[]");
  for (const row of planBuildQueue(orders)) console.log(twinkle(`${row.toy} x${row.count}`));
}

module.exports = { planBuildQueue, main };
if (require.main === module) main();
