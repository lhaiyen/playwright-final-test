import { APIRequestContext, expect } from '@playwright/test';

export class ApiHelper {
  readonly request: APIRequestContext;
  readonly baseUrl: string = 'https://testing.platformforge.dev';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  /**
   * Retrieve Auth Token via Login API endpoint
   */
  async getAuthToken(username: string, password: string): Promise<string> {
    const response = await this.request.post(`${this.baseUrl}/api/auth/login`, {
      data: { username, password },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    return body.token;
  }

  /**
   * Cleanup method: Restore original full name via User Profile API
   */
  async resetFullName(token: string, originalName: string): Promise<void> {
    const response = await this.request.patch(`${this.baseUrl}/api/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data: {
        name: originalName,
      },
    });
    expect(response.status()).toBe(200);
  }
}