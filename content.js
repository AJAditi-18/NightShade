// true = dark, false = light, null = transparent
function isDark(el) {
  const [r, g, b, a] = getComputedStyle(el).backgroundColor.match(/[\d.]+/g).map(Number);
  if (a === 0) return null;
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

const root = document.documentElement;

//To force dark mode only the pages that aren't already in Dark Mode
if (!(isDark(document.body) ?? isDark(root))) root.classList.add("force-dark");

// Alt+Shift+D to toggle it
addEventListener("keydown", (e) => {
  if (e.altKey && e.shiftKey && e.code === "KeyD") root.classList.toggle("force-dark");
});