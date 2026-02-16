import { randomInt } from "../utils.js";
import { faker } from "@faker-js/faker";

const SUB_SECTORS = {
  IT: ["Software", "Infrastructure", "Security", "Support"],
  Marketing: ["Digital", "Content", "SEO", "Events"],
  Sales: ["Domestic", "International", "Key Accounts"],
  "Human Resources": [
    "Recruitment",
    "Payroll",
    "Training",
    "Employee Relations",
  ],
  Finance: ["Accounting", "Auditing", "Budgeting", "Investments"],
  "Research & Development": ["Innovation", "Testing", "Prototyping"],
  "Customer Support": ["Helpdesk", "Technical Support", "Customer Success"],
  Operations: ["Logistics", "Supply Chain", "Procurement"],
  Legal: ["Compliance", "Contracts", "Litigation"],
  Procurement: ["Sourcing", "Vendor Management"],
  Design: ["UI/UX", "Graphic", "Industrial"],
  "Product Management": ["Planning", "Strategy", "Analytics"],
};

function toShortCode(name, max = 2) {
  return name
    .replace(/&/g, "")
    .split(/[\s/-]+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, max);
}

export function generateSectors(services, sectorRange) {
  const sectors = [];

  services.forEach((service) => {
    const subList = SUB_SECTORS[service.type] || [];

    if (subList.length === 0) return; // rien à générer pour ce service

    const numSectors = randomInt(
      sectorRange[0],
      Math.min(sectorRange[1], subList.length),
    );

    for (let i = 0; i < numSectors; i++) {
      const subName = subList[i % subList.length];

      sectors.push({
        id: faker.string.uuid(),
        name: `${subName}`,
        code: `${service.code}-${toShortCode(subName, 2)}`,
        serviceId: service.id,
      });
    }
  });

  return sectors;
}
