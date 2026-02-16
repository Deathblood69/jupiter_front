import { faker } from "@faker-js/faker";

function toEnterpriseCode(name) {
  return name
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);
}

export function generateEnterprises(numEnterprises) {
  const enterprises = [];

  for (let i = 0; i < numEnterprises; i++) {
    const name = faker.company.name();

    enterprises.push({
      id: faker.string.uuid(),
      name,
      code: toEnterpriseCode(name), // 🔥 ex: MN
      address: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      country: faker.location.country(),
      founded: faker.date.past({ years: 50 }).getFullYear(),
    });
  }

  return enterprises;
}
