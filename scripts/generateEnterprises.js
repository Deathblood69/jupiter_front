// scripts/generateEnterprises.js
import { faker } from "@faker-js/faker";
import { generateUUID } from "./utils.js";

export function generateEnterprises(numEnterprises) {
  const enterprises = [];
  for (let i = 0; i < numEnterprises; i++) {
    enterprises.push({
      id: generateUUID(),
      name: faker.company.name(),
    });
  }
  return enterprises;
}
