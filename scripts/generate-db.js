// scripts/generate.js
import fs from "fs-extra";

import { generateEnterprises } from "./entities/generateEnterprises.js";
import { generateServices } from "./entities/generateServices.js";
import { generateSectors } from "./entities/generateSectors.js";
import { generateOffices } from "./entities/generateOffices.js";
import { generateUsers } from "./entities/generateUsers.js";

const NUM_ENTERPRISES = 3;
const SERVICE_RANGE = [2, 4];
const SECTOR_RANGE = [2, 5];
const OFFICE_RANGE = [2, 4];
const USER_RANGE = [3, 10];

const enterprises = generateEnterprises(NUM_ENTERPRISES);
const services = generateServices(enterprises, SERVICE_RANGE);
const sectors = generateSectors(services, SECTOR_RANGE);
const offices = generateOffices(sectors, OFFICE_RANGE);
const users = generateUsers(offices, USER_RANGE);

// Sauvegarde dans db.json
fs.writeJsonSync(
  "db.json",
  { enterprises, services, sectors, offices, users },
  { spaces: 2 },
);

console.info("db.json successfully generated. !");
