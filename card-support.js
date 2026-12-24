// Browsers from before 2022, some inside chat apps, lack these four, and one missing stopped the whole card: a friend
// opened a card and got a script error (2026-12-24). First in the card's scripts, so the rest can use them as they are.
(() => {
  const add = (on, name, value) => { if (!on[name]) Object.defineProperty(on, name, {value, configurable:true, writable:true}); };
  const at = function(i) { i = Math.trunc(i) || 0; return this[i<0 ? this.length+i : i]; };
  add(window, "structuredClone", v => JSON.parse(JSON.stringify(v)));  // a card is plain data: numbers, words, true and false
  add(Object, "hasOwn", (o,key) => Object.prototype.hasOwnProperty.call(o,key));
  add(Array.prototype, "at", at);
  add(String.prototype, "at", at);
})();
