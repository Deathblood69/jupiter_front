// scripts/utils.js
export const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

// Compteurs globaux d'identifiants
export const ids = {
  enterpriseId: 1,
  serviceId: 1,
  sectorId: 1,
  officeId: 1,
  userId: 1,
};
