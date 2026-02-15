// scripts/generateServices.js
import { ids, randomInt } from "./utils.js";

export function generateServices(enterprises, serviceRange) {
  const services = [];
  enterprises.forEach((enterprise) => {
    const numServices = randomInt(...serviceRange);
    for (let s = 0; s < numServices; s++) {
      services.push({
        id: ids.serviceId++,
        name: String.fromCharCode(65 + s),
        enterpriseId: enterprise.id,
      });
    }
  });
  return services;
}
