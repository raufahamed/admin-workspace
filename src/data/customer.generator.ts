import { faker } from "@faker-js/faker";
import type { Customer } from "../types";

export const generateCustomers = (count: number): Customer[] => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    company: faker.company.name(),
    status: faker.helpers.arrayElement(["active", "inactive", "pending"]),
    createdAt: faker.date.past().toISOString(),
  }));
};
