const COLORS = [31, 32, 33, 36];
exports.twinkle = (text) =>
  [...text].map((ch, i) => `\x1b[${COLORS[i % COLORS.length]}m${ch}`).join("") + "\x1b[0m";
