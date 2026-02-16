// scripts/generateUsers.js
import { faker } from "@faker-js/faker";
import { randomInt } from "../utils.js";

export function generateUsers(offices, userRange) {
  const users = [];
  offices.forEach((office) => {
    const numUsers = randomInt(...userRange);
    for (let u = 0; u < numUsers; u++) {
      users.push({
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        officeId: office.id,
      });
    }
  });
  return users;
}
