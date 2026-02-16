// scripts/generateUsers.js
import { faker } from "@faker-js/faker";
import { generateUUID, randomInt } from "../utils.js";

export function generateUsers(offices, userRange) {
  const users = [];
  offices.forEach((office) => {
    const numUsers = randomInt(...userRange);
    for (let u = 0; u < numUsers; u++) {
      users.push({
        id: generateUUID(),
        name: faker.person.fullName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        officeId: office.id,
      });
    }
  });
  return users;
}
