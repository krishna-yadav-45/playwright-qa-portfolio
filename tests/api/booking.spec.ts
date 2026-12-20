import { test, expect } from '../../fixtures/api.fixture';
import { buildBooking } from '../../test-data/booking';
import { bookingSchema } from '../../test-data/booking.schema';

test.describe('Restful-Booker API', () => {
  test('health check returns 201 @smoke', async ({ bookingClient }) => {
    const res = await bookingClient.ping();
    expect(res.status()).toBe(201);
  });

  test('create booking returns id and same data @smoke', async ({ bookingClient, token }) => {
    const payload = buildBooking();
    const res = await bookingClient.create(payload);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.bookingid).toBeGreaterThan(0);
    expect(body.booking).toMatchObject(payload);
    await bookingClient.remove(body.bookingid, token);
  });

  test('get booking by id returns created data @regression', async ({
    bookingClient,
    createdBooking,
  }) => {
    const res = await bookingClient.get(createdBooking.id);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(createdBooking.data);
  });

  test('get booking response matches schema @regression', async ({
    bookingClient,
    createdBooking,
  }) => {
    const res = await bookingClient.get(createdBooking.id);
    const body = await res.json();
    expect(() => bookingSchema.parse(body)).not.toThrow();
  });

  test('list filter finds the created booking @regression', async ({
    bookingClient,
    createdBooking,
  }) => {
    const res = await bookingClient.list({
      firstname: createdBooking.data.firstname,
      lastname: createdBooking.data.lastname,
    });
    expect(res.status()).toBe(200);
    const ids = (await res.json()).map((b: { bookingid: number }) => b.bookingid);
    expect(ids).toContain(createdBooking.id);
  });

  test('PUT updates the whole booking @regression', async ({
    bookingClient,
    createdBooking,
    token,
  }) => {
    const updated = buildBooking({ firstname: 'Krishna', lastname: 'Yadav' });
    const res = await bookingClient.update(createdBooking.id, updated, token);
    expect(res.status()).toBe(200);
    expect(await res.json()).toMatchObject(updated);
  });

  test('PATCH updates only one field @regression', async ({
    bookingClient,
    createdBooking,
    token,
  }) => {
    const res = await bookingClient.patch(createdBooking.id, { firstname: 'Patched' }, token);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.firstname).toBe('Patched');
    expect(body.lastname).toBe(createdBooking.data.lastname);
  });

  test('DELETE removes the booking @regression', async ({
    bookingClient,
    createdBooking,
    token,
  }) => {
    const del = await bookingClient.remove(createdBooking.id, token);
    expect(del.status()).toBe(201);
    const res = await bookingClient.get(createdBooking.id);
    expect(res.status()).toBe(404);
  });

  test('update without token is forbidden @regression', async ({
    bookingClient,
    createdBooking,
  }) => {
    const res = await bookingClient.update(createdBooking.id, buildBooking());
    expect(res.status()).toBe(403);
  });

  test('non-existing booking returns 404 @regression', async ({ bookingClient }) => {
    const res = await bookingClient.get(999999999);
    expect(res.status()).toBe(404);
  });

  test('wrong password returns Bad credentials @regression', async ({ bookingClient }) => {
    const res = await bookingClient.auth('admin', 'wrong-password');
    expect((await res.json()).reason).toBe('Bad credentials');
  });
});
