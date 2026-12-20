import { faker } from '@faker-js/faker';

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
};

export const buildBooking = (overrides: Partial<Booking> = {}): Booking => ({
  firstname: faker.person.firstName(),
  lastname: faker.person.lastName(),
  totalprice: faker.number.int({ min: 100, max: 1000 }),
  depositpaid: faker.datatype.boolean(),
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
  additionalneeds: 'Breakfast',
  ...overrides,
});
