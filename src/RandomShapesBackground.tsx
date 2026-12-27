import { useEffect, useRef } from "preact/hooks";
import Delaunator from "delaunator";

type Point = { x: number; y: number; dx: number; dy: number; startX: number; startY: number };

function seededRandom(seed: number): () => number {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

export default function RandomShapesBackground() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pointsRef = useRef<Point[]>([]);
  const trianglesRef = useRef<number[]>([]);
  const linesRef = useRef<SVGLineElement[]>([]);
  const dotsRef = useRef<SVGCircleElement[]>([]);
  const chalkTrianglesRef = useRef<SVGPolygonElement[]>([]);
  const seedRef = useRef<number>(Math.floor(Math.random() * 1000000));
  const cursorPos = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });
  let animationFrame: number | null = null;

  const initializePointsAndTriangles = (seed: number) => {
    const svg = svgRef.current;
    if (!svg || typeof document === "undefined") return;

    const width = svg.clientWidth;
    const height = svg.clientHeight; // The background stays still while the page scrolls

    const random = seededRandom(seed);
    const points: Point[] = [];
    const gridSpacing = 100;
    const jitterAmount = 60;
    const speed = 0.005; // Much slower movement

    // Generate points
    for (let y = -gridSpacing; y < height + gridSpacing; y += gridSpacing) {
      for (let x = -gridSpacing; x < width + gridSpacing; x += gridSpacing) {
        const jitterX = (random() - 0.5) * jitterAmount;
        const jitterY = (random() - 0.5) * jitterAmount;

        const startX = x + jitterX;
        const startY = y + jitterY;

        const dx = (random() - 0.5) * speed;
        const dy = (random() - 0.5) * speed;
        points.push({ x: startX, y: startY, dx, dy, startX, startY });
      }
    }

    pointsRef.current = points;

    // Start clean, so a smaller window leaves no old shapes behind
    svg.replaceChildren();
    linesRef.current = [];
    dotsRef.current = [];
    chalkTrianglesRef.current = [];

    // Generate Delaunay triangulation
    const delaunay = Delaunator.from(points.map((p) => [p.x, p.y]));
    const triangles = delaunay.triangles;

    if (triangles) {
      trianglesRef.current = Array.from(triangles);
    } else {
      trianglesRef.current = [];
    }
  };

  const isPointInTriangle = (px: number, py: number, p1: Point, p2: Point, p3: Point): boolean => {
    const area = (a: Point, b: Point, c: Point) =>
      Math.abs((a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y)) / 2);

    const totalArea = area(p1, p2, p3);
    const area1 = area({ x: px, y: py, dx: 0, dy: 0, startX: 0, startY: 0 }, p2, p3);
    const area2 = area(p1, { x: px, y: py, dx: 0, dy: 0, startX: 0, startY: 0 }, p3);
    const area3 = area(p1, p2, { x: px, y: py, dx: 0, dy: 0, startX: 0, startY: 0 });

    return Math.abs(totalArea - (area1 + area2 + area3)) < 0.01;
  };

  const drawScene = () => {
    if (typeof document === "undefined") return;
    const svg = svgRef.current;
    if (!svg) return;

    // Detect dark mode and adjust colors
    const isDarkMode = document.documentElement.classList.contains("dark");
    const backgroundColor = isDarkMode ? "#171a24" : "#f5f5f5"; // Dark navy or light gray
    const lineColor = isDarkMode ? "#1e212e" : "#eeeeee"; // Black or very light gray
    const dotColor = lineColor;
    const chalkOutlineColor = "#a020f0"; // Purple chalk color

    svg.style.backgroundColor = backgroundColor;

    const points = pointsRef.current;
    const triangles = trianglesRef.current;

    // Reuse lines
    while (linesRef.current.length < triangles.length) {
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("stroke", lineColor);
      line.setAttribute("stroke-width", "2");
      linesRef.current.push(line);
      svg.appendChild(line);
    }

    // Reuse dots
    while (dotsRef.current.length < points.length) {
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("r", "2");
      dot.setAttribute("fill", dotColor);
      dotsRef.current.push(dot);
      svg.appendChild(dot);
    }

    // Reuse chalk outlines
    while (chalkTrianglesRef.current.length < triangles.length / 3) {
      const triangle = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      triangle.setAttribute("fill", "none");
      triangle.setAttribute("stroke", chalkOutlineColor);
      triangle.setAttribute("stroke-width", "3");
      triangle.setAttribute("stroke-linejoin", "round");
      chalkTrianglesRef.current.push(triangle);
      svg.appendChild(triangle);
    }

    const { x: cursorX, y: cursorY } = cursorPos.current;

    // Update lines
    for (let i = 0; i < triangles.length; i += 3) {
      const p1 = points[triangles[i]];
      const p2 = points[triangles[i + 1]];
      const p3 = points[triangles[i + 2]];

      const line1 = linesRef.current[i];
      const line2 = linesRef.current[i + 1];
      const line3 = linesRef.current[i + 2];

      line1.setAttribute("x1", p1.x.toString());
      line1.setAttribute("y1", p1.y.toString());
      line1.setAttribute("x2", p2.x.toString());
      line1.setAttribute("y2", p2.y.toString());
      line1.setAttribute("stroke", lineColor);

      line2.setAttribute("x1", p2.x.toString());
      line2.setAttribute("y1", p2.y.toString());
      line2.setAttribute("x2", p3.x.toString());
      line2.setAttribute("y2", p3.y.toString());
      line2.setAttribute("stroke", lineColor);

      line3.setAttribute("x1", p3.x.toString());
      line3.setAttribute("y1", p3.y.toString());
      line3.setAttribute("x2", p1.x.toString());
      line3.setAttribute("y2", p1.y.toString());
      line3.setAttribute("stroke", lineColor);

      // Highlight triangle if cursor is inside
      const isHovered = isPointInTriangle(cursorX, cursorY, p1, p2, p3);
      const chalkTriangle = chalkTrianglesRef.current[i / 3];
      if (isHovered) {
        chalkTriangle.setAttribute("points", `${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`);
        chalkTriangle.style.display = "block";
      } else {
        chalkTriangle.style.display = "none";
      }
    }

    // Update dots
    points.forEach((p, index) => {
      const dot = dotsRef.current[index];
      dot.setAttribute("cx", p.x.toString());
      dot.setAttribute("cy", p.y.toString());
      dot.setAttribute("fill", dotColor);
    });
  };

  const animate = () => {
    const points = pointsRef.current;

    points.forEach((p) => {
      const distanceX = p.x - p.startX;
      const distanceY = p.y - p.startY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      if (distance > 10) {
        p.dx = -distanceX * 0.005; // Slower return force
        p.dy = -distanceY * 0.005;
      }

      p.x += p.dx;
      p.y += p.dy;
    });

    drawScene();
    animationFrame = globalThis.requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (typeof document === "undefined") return;

    const seed = seedRef.current;

    initializePointsAndTriangles(seed);
    drawScene();

    animationFrame = globalThis.requestAnimationFrame(animate);

    // Cleanup on unmount
    return () => {
      if (animationFrame) globalThis.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;

    // Mousemove functionality
    const handleMouseMove = (event: MouseEvent) => {
      const svg = svgRef.current;
      if (!svg) return;
  
      const rect = svg.getBoundingClientRect();
      cursorPos.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };
  
    globalThis.addEventListener("mousemove", handleMouseMove);
  
    return () => {
      globalThis.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);
  
  useEffect(() => {
    if (typeof document === "undefined") return;

    // Resize functionality
    const handleResize = () => {
      const seed = seedRef.current;
      initializePointsAndTriangles(seed); // Reinitialize points and triangles
      drawScene(); // Redraw the scene after reinitializing
    };
  
    globalThis.addEventListener("resize", handleResize);
  
    return () => {
      globalThis.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      class="fixed inset-0 w-full h-full z-[-10] animate-fade-in"
      xmlns="http://www.w3.org/2000/svg"
    ></svg>
  );
}
