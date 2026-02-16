import { faker } from "@faker-js/faker";

const SECTOR_NAMES = [
  "Sales",
  "Human Resources",
  "Finance",
  "Research & Development",
  "Customer Support",
  "Operations",
  "Legal",
  "Procurement",
  "Design",
  "Product Management",
];

function toShortCode(name, max = 3) {
  return name
    .replace(/&/g, "")
    .split(/[\s/-]+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, max);
}

export function generateServices(enterprises, serviceRange) {
  const services = [];

  enterprises.forEach((enterprise) => {
    const numServices = faker.number.int({
      min: serviceRange[0],
      max: serviceRange[0],
    });

    for (let i = 0; i < numServices; i++) {
      const name = SECTOR_NAMES[i % SECTOR_NAMES.length];

      services.push({
        id: faker.string.uuid(),
        name: `${enterprise.code} - ${name}`,
        type: name,
        code: toShortCode(name, 3), // SAL, HR, FIN, RD...
        enterpriseId: enterprise.id,
      });
    }
  });

  return services;
}
