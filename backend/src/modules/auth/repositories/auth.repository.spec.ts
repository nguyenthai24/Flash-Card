import { Model, Types } from 'mongoose';

import { UserRole } from '@/common/shares/enums';
import { User } from '@/schemas/user.schema';
import { AuthRepository } from './auth.repository';

describe('AuthRepository', () => {
  const user = {
    _id: new Types.ObjectId(),
    email: 'learner@example.com',
    password: 'password-hash',
    role: UserRole.USER,
    email_verified_at: null,
    failed_login_attempts: 0,
    must_reset_password: true,
  };
  let query: { select: jest.Mock; exec: jest.Mock };
  let model: {
    findById: jest.Mock;
    findOne: jest.Mock;
    create: jest.Mock;
    findByIdAndUpdate: jest.Mock;
    updateOne: jest.Mock;
  };
  let repository: AuthRepository;

  beforeEach(() => {
    query = {
      select: jest.fn().mockReturnThis(),
      exec: jest.fn().mockResolvedValue(user),
    };
    model = {
      findById: jest.fn().mockReturnValue(query),
      findOne: jest.fn().mockReturnValue(query),
      create: jest.fn().mockResolvedValue(user),
      findByIdAndUpdate: jest.fn().mockReturnValue(query),
      updateOne: jest
        .fn()
        .mockResolvedValue({ matchedCount: 1, modifiedCount: 1 }),
    };
    repository = new AuthRepository(model as unknown as Model<User>);
  });

  it('normalizes email and excludes password unless requested', async () => {
    const result = await repository.findByEmail(' Learner@Example.com ');

    expect(model.findOne).toHaveBeenCalledWith({
      email: 'learner@example.com',
    });
    expect(query.select).toHaveBeenCalledWith('+must_reset_password');
    expect(result).not.toHaveProperty('password');
    expect(result?.must_reset_password).toBe(true);

    const withPassword = await repository.findByEmail('learner@example.com', {
      withPassword: true,
    });
    expect(query.select).toHaveBeenLastCalledWith(
      '+must_reset_password +password',
    );
    expect(withPassword?.password).toBe('password-hash');
  });

  it('looks up users by id, username and OAuth account', async () => {
    expect((await repository.findById(user._id.toString()))?.id).toBe(
      user._id.toString(),
    );
    expect(model.findById).toHaveBeenCalledWith(user._id.toString());

    await repository.findByUsername('learner');
    expect(model.findOne).toHaveBeenLastCalledWith({ username: 'learner' });

    await repository.findByOAuthAccount('google', 'provider-id');
    expect(model.findOne).toHaveBeenLastCalledWith({
      oauth_accounts: {
        $elemMatch: { provider: 'google', providerId: 'provider-id' },
      },
    });

    query.exec.mockResolvedValue(null);
    await expect(repository.findById('missing')).resolves.toBeNull();
  });

  it('creates and updates users without returning password hashes', async () => {
    const data = { email: user.email, password: user.password };
    expect(await repository.create(data)).not.toHaveProperty('password');
    expect(model.create).toHaveBeenCalledWith(data);

    const changes = { first_name: 'Learner', password: 'new-hash' };
    expect(await repository.update('user-id', changes)).not.toHaveProperty(
      'password',
    );
    expect(model.findByIdAndUpdate).toHaveBeenCalledWith(
      'user-id',
      { $set: changes },
      { new: true, runValidators: true },
    );
    expect(query.select).toHaveBeenCalledWith('+must_reset_password');

    query.exec.mockResolvedValue(null);
    await expect(repository.update('missing', changes)).resolves.toBeNull();
  });

  it('updates passwords and marks only unverified emails as verified', async () => {
    await expect(
      repository.updatePasswordById('user-id', 'new-hash'),
    ).resolves.toBe(true);
    expect(model.updateOne).toHaveBeenCalledWith(
      { _id: 'user-id' },
      { $set: { password: 'new-hash' } },
    );

    await expect(
      repository.markEmailVerified(' Learner@Example.com '),
    ).resolves.toBe(true);
    expect(model.updateOne).toHaveBeenLastCalledWith(
      { email: 'learner@example.com', email_verified_at: null },
      { $set: { email_verified_at: expect.any(Date) } },
    );
    model.updateOne.mockResolvedValue({ matchedCount: 0, modifiedCount: 0 });
    await expect(repository.markEmailVerified(user.email)).resolves.toBe(false);
    await expect(
      repository.updatePasswordById('missing', 'new-hash'),
    ).resolves.toBe(false);
  });

  it('propagates database errors', async () => {
    const error = new Error('database unavailable');
    query.exec.mockRejectedValue(error);
    await expect(repository.findByEmail(user.email)).rejects.toThrow(error);
  });
});
