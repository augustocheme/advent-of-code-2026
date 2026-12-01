export {};

// @ts-ignore
const raw = await Bun.file("./input.md").text();
const input = raw.trim().split(/\r?\n/).map(Number);

const map = new Map<number, number>();

for (const id of input) {
  map.set(id, (map.get(id) ?? 0) + 1);
}

const top3: [number, number][] = [];
const bottom3: [number, number][] = [];

for (const entry of map) {
  top3.push(entry);
  top3.sort((a, b) => b[1] - a[1]);

  if (top3.length > 3) {
    top3.pop();
  }

  bottom3.push(entry);
  bottom3.sort((a, b) => a[1] - b[1]);

  if (bottom3.length > 3) {
    bottom3.pop();
  }
}

console.log('Top 3', top3);
console.log('Multiplied', top3[0][0] * top3[1][0] * top3[2][0])

console.log('Bottom 3', bottom3);
console.log('Multiplied', bottom3[0][0] * bottom3[1][0] * bottom3[2][0])
