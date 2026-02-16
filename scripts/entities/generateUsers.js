// scripts/generateUsers.js
import { faker } from "@faker-js/faker";

export function generateUsers(offices, userRange) {
  const users = [];
  offices.forEach((office) => {
    const numUsers = faker.number.int({
      min: userRange[0],
      max: userRange[0],
    });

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
