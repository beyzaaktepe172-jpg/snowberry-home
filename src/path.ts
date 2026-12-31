export type Point = [number, number];
// Flood the walkable pixel grid. Diagonal steps require both adjacent cells.
export function navigatorFor(clear: (x: number, y: number) => boolean) {
  const width = 480,
    size = width * 300,
    open = new Uint8Array(size);
  for (let y = 111; y <= 278; y++)
    for (let x = 24; x <= 456; x++) open[y * width + x] = +clear(x, y);
  return (x: number, y: number, [tx, ty]: Point) => {
    const from = new Int32Array(size),
      q = new Int32Array(size);
    const goal = ty * width + tx;
    let start = Math.round(y) * width + Math.round(x);
    if (!open[start])
      start =
        [start - 1, start + 1, start - width, start + width].find(
          (i) => open[i],
        ) ?? start;
    q[0] = start;
    from[start] = -1;
    let n = 1;
    for (let i = 0; i < n && !from[goal]; i++) {
      const u = q[i];
      for (let dy of [0, width, -width])
        for (let dx of [0, 1, -1]) {
          const v = u + dx + dy;
          if (!open[v] || from[v] || !open[u + dx] || !open[u + dy]) continue;
          from[v] = u;
          q[n++] = v;
        }
    }
    if (!from[goal]) return null;
    const path: Point[] = [];
    for (let i = goal; i !== -1; i = from[i])
      path.push([i % width, Math.floor(i / width)]);
    return path;
  };
}
import type { Player } from "./player";
export function walk(p: Player, route: Point[], dt: number, speed = 0.084) {
  if (route.length) {
    let left = dt * speed;
    while (left > 0 && route.length) {
      const [x, y] = route.at(-1)!,
        dx = x - p.x,
        dy = y - p.y,
        d = Math.hypot(dx, dy);
      if (d) {
        p.face =
          Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : 3) : dy > 0 ? 0 : 2;
        p.moving = true;
      }
      if (d <= left) {
        p.x = x;
        p.y = y;
        route.pop();
        left -= d;
      } else {
        p.x += (dx * left) / d;
        p.y += (dy * left) / d;
        break;
      }
    }
    p.phase += dt * 0.018;
    return;
  }
}
