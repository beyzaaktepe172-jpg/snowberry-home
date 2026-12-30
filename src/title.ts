import { r, cream, star, gold, red } from "./art";
const font: Record<string, number[]> = {
  S: [15, 16, 16, 14, 1, 1, 30],
  N: [17, 25, 25, 21, 19, 19, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  W: [17, 17, 17, 21, 21, 21, 10],
  B: [30, 17, 17, 30, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31],
  R: [30, 17, 17, 30, 20, 18, 17],
  Y: [17, 17, 10, 4, 4, 4, 4],
  H: [17, 17, 17, 31, 17, 17, 17],
  M: [17, 27, 21, 21, 17, 17, 17],
};
export function title() {
  for (let offset of [2, 0])
    Array.from("SNOWBERRY HOME").forEach((ch, i) =>
      font[ch]?.forEach((row, j) => {
        for (let k = 0; k < 5; k++)
          if (row & (16 >> k))
            r(
              157 + i * 12 + k * 2,
              10 + j * 2 + offset,
              2,
              2,
              offset ? "863342" : j < 4 ? "fff3ce" : cream,
            );
      }),
    );
  for (let s of [-1, 1]) {
    let x = 240 + s * 98;
    for (let i = 0; i < 10; i++) {
      r(x + s * i, 16 - i, 3, 6, "509366");
      r(x + s * i, 18 + i / 2, 4, 4, "29705b");
    }
    r(x - 3, 16, 5, 5, red);
    r(x + 1, 13, 4, 4, "ef5342");
    star(x + s * 24, 17, 3, gold);
  }
}
