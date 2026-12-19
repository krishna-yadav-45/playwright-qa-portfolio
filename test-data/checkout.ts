import { faker } from '@faker-js/faker';

export type CheckoutInfo = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  boltShirt: { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
};

export const randomCheckoutInfo = (): CheckoutInfo => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode(),
});

export const checkoutErrorCases = [
  {
    name: 'missing first name',
    info: { firstName: '', lastName: 'Yadav', postalCode: '201301' },
    error: 'First Name is required',
  },
  {
    name: 'missing last name',
    info: { firstName: 'Krishna', lastName: '', postalCode: '201301' },
    error: 'Last Name is required',
  },
  {
    name: 'missing postal code',
    info: { firstName: 'Krishna', lastName: 'Yadav', postalCode: '' },
    error: 'Postal Code is required',
  },
];
