import { test as base, expect } from '@playwright/test';
import { BookingClient } from '../api/BookingClient';
import { buildBooking, type Booking } from '../test-data/booking';

type ApiFixtures = {
  bookingClient: BookingClient;
  token: string;
  createdBooking: { id: number; data: Booking };
};

export const test = base.extend<ApiFixtures>({
  bookingClient: async ({ request }, use) => {
    await use(new BookingClient(request));
  },

  token: async ({ bookingClient }, use) => {
    await use(await bookingClient.getToken());
  },

  // Test se pehle booking banata hai, test ke baad delete kar deta hai (cleanup)
  createdBooking: async ({ bookingClient, token }, use) => {
    const data = buildBooking();
    const res = await bookingClient.create(data);
    expect(res.status()).toBe(200);
    const body = await res.json();
    await use({ id: body.bookingid, data });
    await bookingClient.remove(body.bookingid, token);
  },
});

export { expect };
