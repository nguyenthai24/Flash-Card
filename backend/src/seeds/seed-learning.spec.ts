import 'reflect-metadata';
import mongoose, { Connection, Types } from 'mongoose';
import { CardSchema } from '../schemas/card.schema';
import { VocabularyCollectionSchema } from '../schemas/vocabulary-collection.schema';
import { SAMPLE_COLLECTIONS, seedLearning } from './seed-learning';

describe('learning sample data', () => {
  it('contains valid collections and cards', async () => {
    const Collection = mongoose.model(
      'SampleCollectionTest',
      VocabularyCollectionSchema,
    );
    const CardModel = mongoose.model('SampleCardTest', CardSchema);
    for (const collection of SAMPLE_COLLECTIONS) {
      await expect(
        new Collection({
          ...collection,
          slug: `demo-${collection.key}`,
          status: 'published',
        }).validate(),
      ).resolves.toBeUndefined();
      for (const set of collection.sets) {
        expect(collection.levels).toContain(set.level);
        for (const [position, card] of set.cards.entries()) {
          await expect(
            new CardModel({
              ...card,
              studySetId: new Types.ObjectId(),
              position,
            }).validate(),
          ).resolves.toBeUndefined();
        }
      }
    }
    expect(
      SAMPLE_COLLECTIONS.flatMap((collection) => collection.sets).flatMap(
        (set) => set.cards,
      ),
    ).toHaveLength(20);
  });
});

const describeMongo = process.env.LEARNING_SEED_TEST_URI
  ? describe
  : describe.skip;

describeMongo('learning seed with MongoDB', () => {
  let connection: Connection;
  const userId = new Types.ObjectId();
  const now = new Date('2025-03-10T12:00:00.000Z');

  beforeAll(async () => {
    connection = await mongoose
      .createConnection(process.env.LEARNING_SEED_TEST_URI!, {
        dbName: `learning_seed_test_${new Types.ObjectId().toHexString()}`,
        autoIndex: false,
        serverSelectionTimeoutMS: 5000,
      })
      .asPromise();
    await connection.db!.collection('users').insertOne({ _id: userId });
  });

  afterAll(async () => {
    if (connection) await connection.close();
  });

  it('rejects a missing user before writing sample data', async () => {
    await expect(
      seedLearning(connection, new Types.ObjectId(), now),
    ).rejects.toThrow('User ID does not exist');
    expect(await connection.db!.collection('study_sets').countDocuments()).toBe(
      0,
    );
  });

  it('inserts valid linked records and does not change existing records on rerun', async () => {
    expect(await seedLearning(connection, userId, now)).toEqual({
      inserted: 41,
      skipped: 0,
    });
    const db = connection.db!;
    expect(await db.collection('vocabulary_collections').countDocuments()).toBe(
      2,
    );
    expect(
      await db.collection('study_sets').countDocuments({ ownerId: userId }),
    ).toBe(5);
    expect(await db.collection('cards').countDocuments()).toBe(23);
    expect(
      await db.collection('user_card_progress').countDocuments({ userId }),
    ).toBe(5);
    expect(
      await db.collection('user_study_activities').countDocuments({ userId }),
    ).toBe(5);
    expect(
      await db.collection('user_learning_settings').countDocuments({ userId }),
    ).toBe(1);

    const sets = await db.collection('study_sets').find().toArray();
    const cards = await db.collection('cards').find().toArray();
    const setIds = new Set(sets.map((set) => set._id.toString()));
    expect(cards.every((card) => setIds.has(card.studySetId.toString()))).toBe(
      true,
    );

    await db.collection('user_learning_settings').updateOne(
      { userId },
      {
        $set: { dailyGoalMinutes: 45, timezone: 'Asia/Tokyo' },
      },
    );
    await db.collection('user_card_progress').updateOne(
      { userId },
      {
        $set: { status: 'known', reviewCount: 19 },
      },
    );
    const before = await Promise.all([
      db.collection('user_learning_settings').findOne({ userId }),
      db
        .collection('user_card_progress')
        .find({ userId })
        .sort({ _id: 1 })
        .toArray(),
      db
        .collection('user_study_activities')
        .find({ userId })
        .sort({ _id: 1 })
        .toArray(),
    ]);

    expect(await seedLearning(connection, userId, now)).toEqual({
      inserted: 0,
      skipped: 41,
    });
    const after = await Promise.all([
      db.collection('user_learning_settings').findOne({ userId }),
      db
        .collection('user_card_progress')
        .find({ userId })
        .sort({ _id: 1 })
        .toArray(),
      db
        .collection('user_study_activities')
        .find({ userId })
        .sort({ _id: 1 })
        .toArray(),
    ]);
    expect(after).toEqual(before);
  });
});
