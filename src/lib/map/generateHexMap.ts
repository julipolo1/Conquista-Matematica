import type { Territory } from "@/types/game";

const directions = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
];

const keyFor = (q: number, r: number) => `${q},${r}`;

const shuffle = <T,>(items: T[]) => {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
};

export function generateHexMap(size = 24): Territory[] {
  const coords = new Set<string>([keyFor(0, 0)]);
  const frontier: Array<[number, number]> = [[0, 0]];

  while (coords.size < size && frontier.length > 0) {
    const current = frontier[Math.floor(Math.random() * frontier.length)];

    for (const [dq, dr] of shuffle(directions)) {
      if (coords.size >= size) {
        break;
      }

      const next: [number, number] = [current[0] + dq, current[1] + dr];
      const nextKey = keyFor(next[0], next[1]);

      if (!coords.has(nextKey)) {
        coords.add(nextKey);
        frontier.push(next);
      }
    }
  }

  const startingOwners = ["player-1", "player-2"] as const;

  const territories = [...coords].map((coord, index) => {
    const [q, r] = coord.split(",").map(Number);
    const neighbors = directions
      .map(([dq, dr]) => keyFor(q + dq, r + dr))
      .filter((neighborKey) => coords.has(neighborKey))
      .map((neighborKey) => `t-${neighborKey}`);

    return {
      id: `t-${coord}`,
      q,
      r,
      ownerId: startingOwners[index] ?? null,
      neighbors,
    } satisfies Territory;
  });

  return territories;
}
