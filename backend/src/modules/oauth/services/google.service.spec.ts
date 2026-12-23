import { ConfigService } from '@nestjs/config';
import { GoogleProvider } from './google.service';

describe('GoogleProvider', () => {
  const provider = new GoogleProvider(
    new ConfigService({
      GOOGLE_CLIENT_ID: 'client-id',
      GOOGLE_CLIENT_SECRET: 'client-secret',
    }),
  );

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('exchanges the code and maps a verified Google profile', async () => {
    const fetchMock = jest
      .spyOn(global, 'fetch')
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ access_token: 'access-token' }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          sub: 'google-user',
          email: 'USER@EXAMPLE.COM',
          email_verified: true,
          name: 'Example User',
          picture: 'https://example.com/avatar.png',
        }),
      } as Response);

    await expect(
      provider.fetchProfile({
        code: 'code',
        verifier: 'verifier',
        redirectUri: 'http://localhost:3000/api/oauth/google/callback',
      }),
    ).resolves.toEqual({
      provider: 'google',
      id: 'google-user',
      email: 'user@example.com',
      emailVerified: true,
      name: 'Example User',
      avatar: 'https://example.com/avatar.png',
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][1]?.headers).toEqual({
      Authorization: 'Bearer access-token',
    });
  });
});
