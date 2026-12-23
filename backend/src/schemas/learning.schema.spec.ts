import { model, Types } from 'mongoose';
import { Card, CardSchema } from './card.schema';
import { StudySet, StudySetSchema } from './study-set.schema';
import {
  UserCardProgress,
  UserCardProgressSchema,
} from './user-card-progress.schema';
import {
  UserLearningSettings,
  UserLearningSettingsSchema,
} from './user-learning-settings.schema';
import {
  UserStudyActivity,
  UserStudyActivitySchema,
} from './user-study-activity.schema';
import {
  VocabularyCollection,
  VocabularyCollectionSchema,
} from './vocabulary-collection.schema';

describe('learning schemas', () => {
  const userId = new Types.ObjectId();
  const setId = new Types.ObjectId();
  const cardId = new Types.ObjectId();
  const CollectionModel = model(
    VocabularyCollection.name,
    VocabularyCollectionSchema,
  );
  const StudySetModel = model(StudySet.name, StudySetSchema);
  const CardModel = model(Card.name, CardSchema);
  const ProgressModel = model(UserCardProgress.name, UserCardProgressSchema);
  const ActivityModel = model(UserStudyActivity.name, UserStudyActivitySchema);
  const SettingsModel = model(
    UserLearningSettings.name,
    UserLearningSettingsSchema,
  );

  it('validates a vocabulary collection and normalizes its slug', async () => {
    const collection = new CollectionModel({
      title: '  Vocabulary  ',
      slug: '  Basic-Words ',
      levels: ['A1', 'A2'],
    });
    await expect(collection.validate()).resolves.toBeUndefined();
    expect(collection.title).toBe('Vocabulary');
    expect(collection.slug).toBe('basic-words');
    expect(collection.status).toBe('draft');
    await expect(
      new CollectionModel({
        title: 'Bad',
        slug: 'bad slug',
        levels: ['Z1'],
      }).validate(),
    ).rejects.toThrow();
  });

  it('requires an owner and defaults a study set to private', async () => {
    const set = new StudySetModel({ ownerId: userId, title: 'Greetings' });
    await expect(set.validate()).resolves.toBeUndefined();
    expect(set.visibility).toBe('private');
    expect(set.position).toBe(0);
    await expect(
      new StudySetModel({ title: 'Missing owner' }).validate(),
    ).rejects.toThrow();
    await expect(
      new StudySetModel({
        ownerId: userId,
        title: 'X',
        position: 0.5,
      }).validate(),
    ).rejects.toThrow();
  });

  it('validates required card data and ordering', async () => {
    await expect(
      new CardModel({
        studySetId: setId,
        word: 'hello',
        meaning: 'xin chào',
        position: 0,
      }).validate(),
    ).resolves.toBeUndefined();
    await expect(
      new CardModel({
        studySetId: setId,
        word: ' ',
        meaning: 'xin chào',
        position: -1,
      }).validate(),
    ).rejects.toThrow();
  });

  it('validates per-card progress defaults and rejects invalid values', async () => {
    const progress = new ProgressModel({ userId, cardId });
    await expect(progress.validate()).resolves.toBeUndefined();
    expect(progress.status).toBe('learning');
    expect(progress.reviewCount).toBe(0);
    expect(progress.nextReviewAt).toBeUndefined();
    await expect(
      new ProgressModel({
        userId,
        cardId,
        status: 'invalid',
        reviewCount: -1,
      }).validate(),
    ).rejects.toThrow();
  });

  it('validates local calendar dates and nonnegative integer counters', async () => {
    const activity = new ActivityModel({ userId, localDate: '2024-02-29' });
    await expect(activity.validate()).resolves.toBeUndefined();
    expect(activity.studiedSeconds).toBe(0);
    await expect(
      new ActivityModel({ userId, localDate: '2023-02-29' }).validate(),
    ).rejects.toThrow();
    await expect(
      new ActivityModel({
        userId,
        localDate: '2024-02-29',
        wordsLearned: 1.5,
      }).validate(),
    ).rejects.toThrow();
  });

  it('validates the daily goal and time zone', async () => {
    await expect(
      new SettingsModel({
        userId,
        dailyGoalMinutes: 15,
        timezone: 'Asia/Ho_Chi_Minh',
      }).validate(),
    ).resolves.toBeUndefined();
    await expect(
      new SettingsModel({
        userId,
        dailyGoalMinutes: 0,
        timezone: 'invalid/timezone',
      }).validate(),
    ).rejects.toThrow();
  });

  it('declares unique indexes for slug and per-user records', () => {
    expect(VocabularyCollectionSchema.indexes()).toEqual(
      expect.arrayContaining([
        [{ slug: 1 }, expect.objectContaining({ unique: true })],
      ]),
    );
    expect(UserCardProgressSchema.indexes()).toEqual(
      expect.arrayContaining([
        [{ userId: 1, cardId: 1 }, expect.objectContaining({ unique: true })],
        [{ userId: 1, nextReviewAt: 1 }, expect.any(Object)],
      ]),
    );
    expect(UserStudyActivitySchema.indexes()).toEqual(
      expect.arrayContaining([
        [
          { userId: 1, localDate: 1 },
          expect.objectContaining({ unique: true }),
        ],
      ]),
    );
    expect(UserLearningSettingsSchema.indexes()).toEqual(
      expect.arrayContaining([
        [{ userId: 1 }, expect.objectContaining({ unique: true })],
      ]),
    );
  });
});
