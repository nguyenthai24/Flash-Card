import 'reflect-metadata';
import { createHash } from 'node:crypto';
import mongoose, { Connection, Model, QueryFilter, Types } from 'mongoose';
import { Card, CardSchema } from '../schemas/card.schema';
import { StudySet, StudySetSchema } from '../schemas/study-set.schema';
import {
  UserCardProgress,
  UserCardProgressSchema,
} from '../schemas/user-card-progress.schema';
import {
  UserLearningSettings,
  UserLearningSettingsSchema,
} from '../schemas/user-learning-settings.schema';
import {
  UserStudyActivity,
  UserStudyActivitySchema,
} from '../schemas/user-study-activity.schema';
import {
  VocabularyCollection,
  VocabularyCollectionSchema,
} from '../schemas/vocabulary-collection.schema';
import type { VocabularyLevel } from '../schemas/vocabulary-collection.schema';

type SampleCard = {
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  meaning: string;
  definitionEn: string;
  example: string;
  exampleTranslation: string;
};

type SampleSet = {
  title: string;
  description: string;
  level: VocabularyLevel;
  cards: SampleCard[];
};

export type SampleCollection = {
  key: string;
  title: string;
  description: string;
  levels: VocabularyLevel[];
  sets: SampleSet[];
};

export const SAMPLE_COLLECTIONS: SampleCollection[] = [
  {
    key: 'everyday',
    title: 'Từ vựng giao tiếp hằng ngày',
    description: 'Các từ cơ bản về làm quen và thói quen hằng ngày.',
    levels: ['A1', 'A2'],
    sets: [
      {
        title: 'Làm quen',
        description: 'Những từ hữu ích khi gặp người mới.',
        level: 'A1',
        cards: [
          {
            word: 'greet',
            pronunciation: '/ɡriːt/',
            partOfSpeech: 'verb',
            meaning: 'chào hỏi',
            definitionEn: 'To welcome someone with words or gestures.',
            example: 'We greet our neighbors every morning.',
            exampleTranslation: 'Chúng tôi chào hàng xóm mỗi sáng.',
          },
          {
            word: 'introduce',
            pronunciation: '/ˌɪntrəˈduːs/',
            partOfSpeech: 'verb',
            meaning: 'giới thiệu',
            definitionEn: 'To tell people who someone is.',
            example: 'Please introduce your friend to the group.',
            exampleTranslation: 'Hãy giới thiệu bạn của bạn với nhóm.',
          },
          {
            word: 'neighbor',
            pronunciation: '/ˈneɪbər/',
            partOfSpeech: 'noun',
            meaning: 'hàng xóm',
            definitionEn: 'A person who lives near you.',
            example: 'Our neighbor grows tomatoes.',
            exampleTranslation: 'Hàng xóm của chúng tôi trồng cà chua.',
          },
          {
            word: 'friendly',
            pronunciation: '/ˈfrendli/',
            partOfSpeech: 'adjective',
            meaning: 'thân thiện',
            definitionEn: 'Kind and pleasant to other people.',
            example: 'The new teacher is friendly.',
            exampleTranslation: 'Giáo viên mới rất thân thiện.',
          },
          {
            word: 'conversation',
            pronunciation: '/ˌkɑːnvərˈseɪʃən/',
            partOfSpeech: 'noun',
            meaning: 'cuộc trò chuyện',
            definitionEn: 'An exchange of words between people.',
            example: 'They started a conversation on the bus.',
            exampleTranslation: 'Họ bắt đầu trò chuyện trên xe buýt.',
          },
        ],
      },
      {
        title: 'Thói quen mỗi ngày',
        description: 'Từ vựng nói về hoạt động thường ngày.',
        level: 'A2',
        cards: [
          {
            word: 'routine',
            pronunciation: '/ruːˈtiːn/',
            partOfSpeech: 'noun',
            meaning: 'thói quen hằng ngày',
            definitionEn: 'Things you regularly do in the same way.',
            example: 'Reading is part of my evening routine.',
            exampleTranslation:
              'Đọc sách là một phần thói quen buổi tối của tôi.',
          },
          {
            word: 'prepare',
            pronunciation: '/prɪˈper/',
            partOfSpeech: 'verb',
            meaning: 'chuẩn bị',
            definitionEn: 'To get something ready.',
            example: 'I prepare lunch before work.',
            exampleTranslation: 'Tôi chuẩn bị bữa trưa trước khi đi làm.',
          },
          {
            word: 'commute',
            pronunciation: '/kəˈmjuːt/',
            partOfSpeech: 'verb',
            meaning: 'đi lại hằng ngày',
            definitionEn:
              'To travel regularly between home and work or school.',
            example: 'She commutes by train.',
            exampleTranslation: 'Cô ấy đi làm bằng tàu hỏa.',
          },
          {
            word: 'relax',
            pronunciation: '/rɪˈlæks/',
            partOfSpeech: 'verb',
            meaning: 'thư giãn',
            definitionEn: 'To rest and become less tense.',
            example: 'We relax in the garden after dinner.',
            exampleTranslation: 'Chúng tôi thư giãn trong vườn sau bữa tối.',
          },
          {
            word: 'usually',
            pronunciation: '/ˈjuːʒuəli/',
            partOfSpeech: 'adverb',
            meaning: 'thường thường',
            definitionEn: 'On most occasions.',
            example: 'He usually walks to school.',
            exampleTranslation: 'Cậu ấy thường đi bộ đến trường.',
          },
        ],
      },
    ],
  },
  {
    key: 'learning-work',
    title: 'Học tập và công việc',
    description: 'Từ vựng dùng khi học và làm việc cùng người khác.',
    levels: ['A2', 'B1'],
    sets: [
      {
        title: 'Trong lớp học',
        description: 'Diễn đạt hoạt động học tập cơ bản.',
        level: 'A2',
        cards: [
          {
            word: 'practice',
            pronunciation: '/ˈpræktɪs/',
            partOfSpeech: 'verb',
            meaning: 'luyện tập',
            definitionEn: 'To repeat an activity to improve a skill.',
            example: 'I practice speaking with my sister.',
            exampleTranslation: 'Tôi luyện nói cùng chị gái.',
          },
          {
            word: 'explain',
            pronunciation: '/ɪkˈspleɪn/',
            partOfSpeech: 'verb',
            meaning: 'giải thích',
            definitionEn: 'To make an idea easier to understand.',
            example: 'Can you explain this rule?',
            exampleTranslation: 'Bạn có thể giải thích quy tắc này không?',
          },
          {
            word: 'lesson',
            pronunciation: '/ˈlesən/',
            partOfSpeech: 'noun',
            meaning: 'bài học',
            definitionEn: 'A period of learning about a subject.',
            example: 'Today’s lesson is about questions.',
            exampleTranslation: 'Bài học hôm nay nói về câu hỏi.',
          },
          {
            word: 'review',
            pronunciation: '/rɪˈvjuː/',
            partOfSpeech: 'verb',
            meaning: 'ôn tập',
            definitionEn: 'To study something again.',
            example: 'We review new words on Friday.',
            exampleTranslation: 'Chúng tôi ôn từ mới vào thứ Sáu.',
          },
          {
            word: 'mistake',
            pronunciation: '/mɪˈsteɪk/',
            partOfSpeech: 'noun',
            meaning: 'lỗi sai',
            definitionEn: 'Something done incorrectly.',
            example: 'A mistake can help you learn.',
            exampleTranslation: 'Một lỗi sai có thể giúp bạn học hỏi.',
          },
        ],
      },
      {
        title: 'Làm việc nhóm',
        description: 'Giao tiếp khi cùng thực hiện một dự án.',
        level: 'B1',
        cards: [
          {
            word: 'suggest',
            pronunciation: '/səˈdʒest/',
            partOfSpeech: 'verb',
            meaning: 'đề xuất',
            definitionEn: 'To offer an idea for others to consider.',
            example: 'I suggest a shorter meeting.',
            exampleTranslation: 'Tôi đề xuất một cuộc họp ngắn hơn.',
          },
          {
            word: 'deadline',
            pronunciation: '/ˈdedlaɪn/',
            partOfSpeech: 'noun',
            meaning: 'thời hạn',
            definitionEn: 'The latest time by which work must be finished.',
            example: 'The deadline is next Tuesday.',
            exampleTranslation: 'Hạn chót là thứ Ba tuần tới.',
          },
          {
            word: 'discuss',
            pronunciation: '/dɪˈskʌs/',
            partOfSpeech: 'verb',
            meaning: 'thảo luận',
            definitionEn: 'To talk about something with others.',
            example: 'Let’s discuss the plan tomorrow.',
            exampleTranslation: 'Hãy thảo luận kế hoạch vào ngày mai.',
          },
          {
            word: 'progress',
            pronunciation: '/ˈprɑːɡres/',
            partOfSpeech: 'noun',
            meaning: 'tiến độ',
            definitionEn: 'Movement toward completing a goal.',
            example: 'The team shared its progress.',
            exampleTranslation: 'Nhóm đã chia sẻ tiến độ của mình.',
          },
          {
            word: 'responsible',
            pronunciation: '/rɪˈspɑːnsəbl/',
            partOfSpeech: 'adjective',
            meaning: 'chịu trách nhiệm',
            definitionEn: 'Having a duty to take care of something.',
            example: 'Mai is responsible for the report.',
            exampleTranslation: 'Mai chịu trách nhiệm về báo cáo.',
          },
        ],
      },
    ],
  },
];

type Counts = { inserted: number; skipped: number };
const DAY_MS = 24 * 60 * 60 * 1000;

function sampleId(userId: Types.ObjectId, key: string): Types.ObjectId {
  const hex = createHash('sha256')
    .update(`flash-card-learning-sample-v1:${userId.toHexString()}:${key}`)
    .digest('hex')
    .slice(0, 24);
  return new Types.ObjectId(hex);
}

function localDate(date: Date, timezone: string): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value;
  return `${value('year')}-${value('month')}-${value('day')}`;
}

async function insertIfMissing<T>(
  model: Model<T>,
  filter: QueryFilter<T>,
  value: Partial<T> & { _id?: Types.ObjectId },
  counts: Counts,
) {
  const document = new model(value);
  await document.validate();
  const now = new Date();
  const result = await model.updateOne(
    filter,
    {
      $setOnInsert: { ...document.toObject(), createdAt: now, updatedAt: now },
    },
    { upsert: true, timestamps: false },
  );
  if (result.upsertedCount) counts.inserted++;
  else counts.skipped++;
}

export async function seedLearning(
  connection: Connection,
  userId: Types.ObjectId,
  now = new Date(),
): Promise<Counts> {
  if (!connection.db) throw new Error('MongoDB is not connected.');
  const user = await connection.db.collection('users').findOne({ _id: userId });
  if (!user) throw new Error('User ID does not exist in the users collection.');

  const CollectionModel = connection.model(
    VocabularyCollection.name,
    VocabularyCollectionSchema,
  );
  const SetModel = connection.model(StudySet.name, StudySetSchema);
  const CardModel = connection.model(Card.name, CardSchema);
  const ProgressModel = connection.model(
    UserCardProgress.name,
    UserCardProgressSchema,
  );
  const ActivityModel = connection.model(
    UserStudyActivity.name,
    UserStudyActivitySchema,
  );
  const SettingsModel = connection.model(
    UserLearningSettings.name,
    UserLearningSettingsSchema,
  );
  const counts: Counts = { inserted: 0, skipped: 0 };
  const firstCardIds: Types.ObjectId[] = [];

  for (const collection of SAMPLE_COLLECTIONS) {
    const collectionId = sampleId(userId, `collection:${collection.key}`);
    await insertIfMissing(
      CollectionModel,
      { _id: collectionId },
      {
        _id: collectionId,
        title: collection.title,
        slug: `demo-${userId.toHexString()}-${collection.key}`,
        description: collection.description,
        levels: collection.levels,
        status: 'published',
      },
      counts,
    );

    for (const [setIndex, set] of collection.sets.entries()) {
      const setKey = `${collection.key}:${setIndex}`;
      const setId = sampleId(userId, `set:${setKey}`);
      await insertIfMissing(
        SetModel,
        { _id: setId },
        {
          _id: setId,
          collectionId,
          ownerId: userId,
          title: set.title,
          description: set.description,
          level: set.level,
          position: setIndex,
          visibility: 'public',
        },
        counts,
      );

      for (const [position, card] of set.cards.entries()) {
        const cardId = sampleId(userId, `card:${setKey}:${position}`);
        await insertIfMissing(
          CardModel,
          { _id: cardId },
          {
            _id: cardId,
            studySetId: setId,
            ...card,
            position,
          },
          counts,
        );
        if (firstCardIds.length < 5) firstCardIds.push(cardId);
      }
    }
  }

  const privateSetId = sampleId(userId, 'set:personal');
  await insertIfMissing(
    SetModel,
    { _id: privateSetId },
    {
      _id: privateSetId,
      ownerId: userId,
      title: 'Từ của tôi (mẫu)',
      description: 'Bộ riêng tư để thử chức năng học từ cá nhân.',
      level: 'A1',
      position: 0,
      visibility: 'private',
    },
    counts,
  );
  for (const [position, card] of SAMPLE_COLLECTIONS[0].sets[0].cards
    .slice(0, 3)
    .entries()) {
    const cardId = sampleId(userId, `card:personal:${position}`);
    await insertIfMissing(
      CardModel,
      { _id: cardId },
      {
        _id: cardId,
        studySetId: privateSetId,
        ...card,
        position,
      },
      counts,
    );
  }

  const settings = await SettingsModel.findOne({ userId }).lean();
  const timezone = settings?.timezone ?? 'Asia/Ho_Chi_Minh';
  await insertIfMissing(
    SettingsModel,
    { userId },
    {
      userId,
      timezone,
      dailyGoalMinutes: 15,
    },
    counts,
  );

  for (const [index, cardId] of firstCardIds.entries()) {
    const reviewedAt = new Date(now.getTime() - (4 - index) * DAY_MS);
    await insertIfMissing(
      ProgressModel,
      { userId, cardId },
      {
        userId,
        cardId,
        status: index === 4 ? 'mastered' : index === 3 ? 'known' : 'learning',
        lastReviewedAt: reviewedAt,
        nextReviewAt:
          index < 3
            ? new Date(now.getTime() + (index - 1) * DAY_MS)
            : undefined,
        reviewCount: index === 0 ? 1 : 2,
      },
      counts,
    );
  }

  const dates = new Set<string>();
  for (let day = 4; day >= 0; day--) {
    const checkedInAt = new Date(now.getTime() - day * DAY_MS);
    const date = localDate(checkedInAt, timezone);
    if (dates.has(date)) continue;
    dates.add(date);
    await insertIfMissing(
      ActivityModel,
      { userId, localDate: date },
      {
        userId,
        localDate: date,
        studiedSeconds: 600 + (4 - day) * 120,
        wordsLearned: 1,
        wordsReviewed: day === 4 ? 0 : 1,
        checkedInAt,
      },
      counts,
    );
  }
  return counts;
}

async function main() {
  const userId = process.argv[2];
  if (!userId || !/^[a-f\d]{24}$/i.test(userId) || process.argv.length !== 3) {
    throw new Error(
      'Usage: npm run seed:learning -- <existing-user-object-id>',
    );
  }
  const uri = 'mongodb://localhost:27017/flash-card';
  if (!uri) {
    throw new Error(
      'MONGODB_URI must be set explicitly; use a development database.',
    );
  }
  await mongoose.connect(uri, {
    autoIndex: false,
    autoCreate: false,
    serverSelectionTimeoutMS: 5000,
  });
  try {
    const counts = await seedLearning(
      mongoose.connection,
      new Types.ObjectId(userId),
    );
    console.log(
      `Sample data: ${counts.inserted} inserted, ${counts.skipped} already present.`,
    );
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(
      'Learning seed failed:',
      error instanceof Error ? error.message : error,
    );
    process.exitCode = 1;
  });
}
