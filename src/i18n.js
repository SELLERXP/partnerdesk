/** @param {string} s @param {number} index */
function translate(s, index) {
  const parts = s.split("|");
  return parts[index] || parts[0];
}
export { translate };
