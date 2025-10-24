import { faker } from '@faker-js/faker';

export const testUsers = {
  superAdmin: {
    username: process.env.SAUCE_USERNAME || 'superadmin@example.com',
    password: process.env.SAUCE_PASSWORD || 'superadmin123',
  },
  admin: {
    username: process.env.ADMIN_USERNAME || 'admin1@example.com',
    password: process.env.ADMIN_PASSWORD || 'Your_password!1',
  },
  invalidUser: {
    invalidUsername: process.env.INVALID_USERNAME || 'invalid@example.com',
    invalidPassword: process.env.INVALID_PASSWORD || 'wrong_password',
  },
};

export const cityData = {
  randomCityName: faker.location.city(),
  randomMaterial: faker.commerce.productMaterial(),
  randomYear: faker.date.past({ years: 30 }).getFullYear(),
};

export const driverData = {
  driverName: faker.person.fullName(),
  driverEmail: faker.internet.email(),
  driverPhone: faker.phone.number({style: "international"}),
  driverLicense: `D${faker.string.numeric(7)}`,
  driverAddress: faker.location.streetAddress(),
  Notes: faker.lorem.sentence(),
};

export const inspectorData = {
  inspectorFirstName: faker.person.firstName(),
  inspectorLastName: faker.person.lastName(),
  inspectorEmail: faker.internet.email(),
  inspectorPassword: 'Inspector@1234',
};
