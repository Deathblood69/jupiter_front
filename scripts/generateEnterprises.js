// scripts/generateEnterprises.js
import { faker } from "@faker-js/faker";
import { ids } from "./utils.js";

export function generateEnterprises(numEnterprises) {
  const enterprises = [];
  for (let i = 0; i < numEnterprises; i++) {
    enterprises.push({
      id: ids.enterpriseId++,
      name: faker.company.name(),
    });
  }
  return enterprises;
}
