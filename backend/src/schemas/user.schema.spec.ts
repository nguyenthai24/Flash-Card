import 'reflect-metadata';
import { UserSchema } from './user.schema';

describe('UserSchema', () => {
  it('defines nullable authentication dates as Date fields', () => {
    const emailVerifiedAt = UserSchema.path('email_verified_at');

    expect(emailVerifiedAt.instance).toBe('Date');
    expect(emailVerifiedAt.options.default).toBeNull();
  });
});
