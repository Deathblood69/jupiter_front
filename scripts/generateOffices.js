// scripts/generateOffices.js
import { ids, randomInt } from "./utils.js";

export function generateOffices(sectors, officeRange) {
  const offices = [];
  sectors.forEach((sector) => {
    const numOffices = randomInt(...officeRange);
    for (let o = 0; o < numOffices; o++) {
      offices.push({
        id: ids.officeId++,
        name: `${sector.name}${o + 1}`,
        sectorId: sector.id,
      });
    }
  });
  return offices;
}
