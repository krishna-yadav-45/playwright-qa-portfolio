import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { Booking } from '../test-data/booking';

export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  private authHeaders(token?: string) {
    return token ? { Cookie: `token=${token}` } : {};
  }

  ping(): Promise<APIResponse> {
    return this.request.get('/ping');
  }

  auth(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth', { data: { username, password } });
  }

  async getToken(): Promise<string> {
    const res = await this.auth(
      process.env.API_USER ?? 'admin',
      process.env.API_PASSWORD ?? 'password123',
    );
    const body = await res.json();
    if (!body.token) throw new Error(`Login failed: ${JSON.stringify(body)}`);
    return body.token;
  }

  list(params: Record<string, string> = {}): Promise<APIResponse> {
    return this.request.get('/booking', { params });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  update(id: number, booking: Booking, token?: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: this.authHeaders(token),
    });
  }

  patch(id: number, changes: Partial<Booking>, token?: string): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, {
      data: changes,
      headers: this.authHeaders(token),
    });
  }

  remove(id: number, token?: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: this.authHeaders(token) });
  }
}
