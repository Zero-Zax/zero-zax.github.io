const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Lays a see-through layer of the item's own text color over it, then fades it. */
function flash(item: Element, edge: number, duration: number) {
  if (calm()) return;
  const light = getComputedStyle(item).color.replace("rgb(", "rgba(").replace(")", ", 0.25)");
  const layer = (color: string) => ({
    boxShadow: `inset 0 0 0 1000px ${color}, 0 0 0 ${edge}px ${color}`,
  });
  item.animate?.([layer(light), layer("transparent")], { duration, easing: "ease-out" });
}

/** Lightly flashes whatever you click: links, buttons and whole project rows. */
export function flashOnClick() {
  let flashedOnPress = false;

  const flashClicked = (event: Event) => {
    if (!(event.target instanceof Element)) return;
    const item = event.target.closest("[data-flash]") ?? event.target.closest("a, button");
    if (item) flash(item, 0, 400);
  };

  // A mouse flashes on the press, so it shows before the click does its work.
  addEventListener("pointerdown", (event) => {
    flashedOnPress = event.pointerType === "mouse" && event.button === 0;
    if (flashedOnPress) flashClicked(event);
  });
  // Touch waits for the tap, so scrolling doesn't flash. Keys come here too.
  addEventListener("click", (event) => {
    if (!flashedOnPress) flashClicked(event);
    flashedOnPress = false;
  }, true);
}

/** Waits for the page to stop scrolling, then flashes the part it landed on. */
function flashOnArrival(target: Element) {
  let last = scrollY;
  let since = performance.now();
  const check = () => {
    const now = performance.now();
    if (scrollY !== last) {
      last = scrollY;
      since = now;
    }
    if (now - since < 120) requestAnimationFrame(check);
    else flash(target, 8, 1000);
  };
  requestAnimationFrame(check);
}

/** Links to a part of the page show where it is. The scrolling is in styles.css. */
export function flashSections() {
  const target = (hash: string) => (hash.length > 1 ? document.getElementById(hash.slice(1)) : null);

  // Coming from another page, for example from a project back to Projects.
  const landed = target(location.hash);
  if (landed) flashOnArrival(landed);

  addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || link.origin !== location.origin || link.pathname !== location.pathname) return;
    const section = target(link.hash);
    if (section) flashOnArrival(section);
  });
}
