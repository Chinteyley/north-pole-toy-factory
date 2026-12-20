const palette = require("./lib/palette.min.js");
const COLORS = [31, 32, 33, 36].map((c) => palette[c] && c);
exports.twinkle = (text) =>
  [...text].map((ch, i) => `\x1b[${COLORS[i % COLORS.length]}m${ch}`).join("") + "\x1b[0m";
