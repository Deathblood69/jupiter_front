import { faker } from "@faker-js/faker";

const OFFICE_TYPES = [
  "Headquarters",
  "Branch",
  "Lab",
  "Studio",
  "Hub",
  "Center",
];

function toShortCode(name) {
  return name[0].toUpperCase(); // H, B, L...
}

export function generateOffices(sectors, officeRange) {
  const offices = [];

  sectors.forEach((sector) => {
    const numOffices = faker.number.int({
      min: officeRange[0],
      max: officeRange[0],
    });

    for (let i = 0; i < numOffices; i++) {
      const type = OFFICE_TYPES[i % OFFICE_TYPES.length];

      offices.push({
        id: faker.string.uuid(),
        name: `${type}`,
        code: `${sector.code}-${toShortCode(type)}`, // SAL-D-H
        sectorId: sector.id,
      });
    }
  });

  return offices;
}
