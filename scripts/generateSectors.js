// scripts/generateSectors.js
import { generateUUID, randomInt } from "./utils.js";

export function generateSectors(services, sectorRange) {
  const sectors = [];
  services.forEach((service) => {
    const numSectors = randomInt(...sectorRange);
    for (let s = 0; s < numSectors; s++) {
      sectors.push({
        id: generateUUID(),
        name: `${service.name}${s + 1}`,
        serviceId: service.id,
      });
    }
  });
  return sectors;
}
