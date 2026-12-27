import Delaunator from "delaunator";
import { useEffect, useRef } from "preact/hooks";

type Color = [number, number, number];

// Each theme goes from a low face to a raised one, and the light has its own color.
const themes = {
  light: { low: [226, 217, 238], high: [252, 250, 254], glow: [255, 176, 120], strength: 0.42 },
  dark: { low: [14, 11, 20], high: [52, 38, 80], glow: [255, 138, 76], strength: 0.3 },
} satisfies Record<string, { low: Color; high: Color; glow: Color; strength: number }>;

const spacing = 120;
const mix = (a: number, b: number, amount: number) => a + (b - a) * amount;

/**
 * A field of triangles that slowly rises and falls. A warm light follows the
 * pointer across it, or wanders by itself on a touch screen.
 */
export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let scale = 1;
    let width = 0;
    let height = 0;
    let xs: number[] = [];
    let ys: number[] = [];
    let phases: number[] = [];
    let corners: Uint32Array = new Uint32Array();
    let frame = 0;
    let last = 0;
    let pointer: { x: number; y: number } | null = null;
    const light = { x: 0, y: 0 };

    const build = () => {
      scale = Math.min(devicePixelRatio || 1, 2);
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      xs = [];
      ys = [];
      phases = [];
      for (let y = -spacing; y < height + spacing * 1.5; y += spacing) {
        for (let x = -spacing; x < width + spacing * 1.5; x += spacing) {
          xs.push(x + (Math.random() - 0.5) * spacing * 0.75);
          ys.push(y + (Math.random() - 0.5) * spacing * 0.75);
          phases.push(Math.random() * Math.PI * 2);
        }
      }
      corners = Delaunator.from(xs.map((x, i) => [x, ys[i]])).triangles;
      light.x = width * 0.72;
      light.y = height * 0.3;
    };

    const draw = (time: number) => {
      const t = time / 1000;
      const theme = document.documentElement.classList.contains("dark") ? themes.dark : themes.light;
      const goal = pointer ?? {
        x: width * (0.5 + 0.34 * Math.cos(t * 0.13)),
        y: height * (0.42 + 0.3 * Math.sin(t * 0.17)),
      };
      const pull = still.matches ? 1 : 0.06;
      light.x += (goal.x - light.x) * pull;
      light.y += (goal.y - light.y) * pull;

      const rise = phases.map((phase, i) =>
        30 * Math.sin(t * 0.35 + phase) + 22 * Math.sin(t * 0.2 + xs[i] * 0.004 + ys[i] * 0.006)
      );
      const reach = Math.max(260, Math.min(width, height) * 0.5);
      let under = -1;

      for (let i = 0; i < corners.length; i += 3) {
        const [a, b, c] = [corners[i], corners[i + 1], corners[i + 2]];
        // The way a face tilts decides how much light it catches.
        const ux = xs[b] - xs[a], uy = ys[b] - ys[a], uz = rise[b] - rise[a];
        const vx = xs[c] - xs[a], vy = ys[c] - ys[a], vz = rise[c] - rise[a];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const size = Math.hypot(nx, ny, nz) || 1;
        const facing = nz < 0 ? -1 : 1;
        nx = (nx * facing) / size;
        ny = (ny * facing) / size;
        nz = (nz * facing) / size;
        const shade = Math.min(1, Math.max(0, 0.42 - nx * 0.75 - ny * 0.85));

        const dx = (xs[a] + xs[b] + xs[c]) / 3 - light.x;
        const dy = (ys[a] + ys[b] + ys[c]) / 3 - light.y;
        const distance = Math.hypot(dx, dy) || 1;
        const toward = Math.max(0, nz * 0.7 - (nx * dx + ny * dy) / distance);
        const glow = theme.strength * toward * Math.exp(-(distance * distance) / (reach * reach));

        context.fillStyle = `rgb(${
          theme.low.map((low, k) =>
            Math.round(mix(mix(low, theme.high[k], shade), theme.glow[k], Math.min(glow, 0.6)))
          ).join(" ")
        })`;
        context.strokeStyle = context.fillStyle;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(xs[a], ys[a]);
        context.lineTo(xs[b], ys[b]);
        context.lineTo(xs[c], ys[c]);
        context.closePath();
        context.fill();
        context.stroke();
        if (pointer && context.isPointInPath(pointer.x * scale, pointer.y * scale)) {
          under = i;
        }
      }

      // The triangle under the pointer keeps its purple outline.
      if (under >= 0) {
        context.strokeStyle = "#a020f0";
        context.lineWidth = 2.5;
        context.lineJoin = "round";
        context.beginPath();
        for (const corner of corners.subarray(under, under + 3)) {
          context.lineTo(xs[corner], ys[corner]);
        }
        context.closePath();
        context.stroke();
      }
    };

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      // About 30 drawings a second is smooth enough at this speed.
      if (time - last < 32) return;
      last = time;
      draw(time);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (still.matches) draw(0);
      else frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      // Phones change the height when their address bar hides. That's no reason to redraw.
      if (innerWidth === width && Math.abs(innerHeight - height) < 120) return;
      build();
      start();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer = { x: event.clientX, y: event.clientY };
      if (still.matches) draw(0);
    };
    const leave = () => {
      pointer = null;
    };
    // Without motion nothing redraws by itself, so a theme change has to.
    const themeChange = new MutationObserver(() => still.matches && draw(0));

    build();
    start();
    themeChange.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    still.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      themeChange.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      still.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas ref={canvasRef} aria-hidden="true" class="fixed inset-0 w-full h-[100lvh] -z-10" />
  );
}
