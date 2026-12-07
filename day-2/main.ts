export {};

// @ts-ignore
const instructions = (await Bun.file("./input.md").text()).trim().split('');
console.log("instructions: ",instructions)
const waypoints: string[] = ['r', 'o', 'y', 'g', 'b', 'v'];

let distance: number = 0;
let startingWaypoint: number = 0;

for (const instruction of instructions) {
  for (let i = 1; i <= waypoints.length; i++) {
    const currentWaypoint = (startingWaypoint + i) % waypoints.length;

    if (waypoints[currentWaypoint] === instruction) {
      distance += i;
      startingWaypoint = currentWaypoint;
      break;
    }
  }
}

console.log("Total Distance: ", distance)

const getDistance = (waypoint: string) => {
  const index = waypoints.indexOf(waypoint);

  return (index - startingWaypoint + waypoints.length) % waypoints.length || waypoints.length;
};

const reordered = [...instructions].sort(
  (a, b) => getDistance(b) - getDistance(a)
);

let distance2: number = 0

while (reordered.length > 0) {
  for (let i = waypoints.length; i >= 1; i--) {
    const currentWaypoint =
      (startingWaypoint + i) % waypoints.length;

    const color = waypoints[currentWaypoint];
    const index = reordered.indexOf(color);

    if (index !== -1) {
      distance2 += i;
      startingWaypoint = currentWaypoint;

      reordered.splice(index, 1);
      break;
    }
  }
}

console.log("Total Distance: ", distance2)
