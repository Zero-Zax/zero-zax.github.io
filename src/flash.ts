/** Lightly flashes whatever you click: links, buttons and whole project rows. */
export function flashOnClick() {
  let flashedOnPress = false;

  const flash = (event: Event) => {
    if (!(event.target instanceof Element)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const item = event.target.closest("[data-flash]") ?? event.target.closest("a, button");
    if (!item) return;
    // A see-through layer of the item's own text color, over its background.
    const light = getComputedStyle(item).color.replace("rgb(", "rgba(").replace(")", ", 0.25)");
    item.animate?.(
      [{ boxShadow: `inset 0 0 0 1000px ${light}` }, { boxShadow: "inset 0 0 0 1000px transparent" }],
      { duration: 400, easing: "ease-out" },
    );
  };

  // A mouse flashes on the press, so it shows before the click does its work.
  addEventListener("pointerdown", (event) => {
    flashedOnPress = event.pointerType === "mouse" && event.button === 0;
    if (flashedOnPress) flash(event);
  });
  // Touch waits for the tap, so scrolling doesn't flash. Keys come here too.
  addEventListener("click", (event) => {
    if (!flashedOnPress) flash(event);
    flashedOnPress = false;
  }, true);
}
