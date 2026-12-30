'use client';

import { Checkbox, Modal } from '@mantine/core';
import { useState, type FormEvent } from 'react';
import { ActionLink, Meter, PageIntro, Panel, Section, Tag } from '~/shared/ui/workspace/Ui';
import styles from '~/shared/ui/workspace/workspace.module.css';

type PracticeMode = 'default' | 'hidden-meaning';
type Difficulty = 'basic' | 'advanced';

interface TypingExercise {
  sentence: string;
  meaning: string;
  chunks: string[];
}

const exercises: TypingExercise[] = [
  {
    sentence: 'Hello, my name is Anna.',
    meaning: 'Xin chào, tôi tên là Anna.',
    chunks: ['Hello,', 'my name is', 'Anna.'],
  },
  {
    sentence: 'I am from Vietnam.',
    meaning: 'Tôi đến từ Việt Nam.',
    chunks: ['I am', 'from Vietnam.'],
  },
  {
    sentence: 'This is my friend.',
    meaning: 'Đây là bạn của tôi.',
    chunks: ['This is', 'my friend.'],
  },
  {
    sentence: 'She is a student.',
    meaning: 'Cô ấy là một học sinh.',
    chunks: ['She is', 'a student.'],
  },
  {
    sentence: 'Where are you from?',
    meaning: 'Bạn đến từ đâu?',
    chunks: ['Where are', 'you from?'],
  },
];

function normalizeAnswer(value: string) {
  return value
    .toLocaleLowerCase()
    .replace(/[.,!?;:]/g, '')
    .trim()
    .replace(/\s+/g, ' ');
}

export function TypingScreen() {
  const [settingsOpen, setSettingsOpen] = useState(true);
  const [mode, setMode] = useState<PracticeMode>('default');
  const [difficulty, setDifficulty] = useState<Difficulty>('basic');
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [speechError, setSpeechError] = useState('');

  const exercise = exercises[exerciseIndex];
  const isCorrect = feedback.startsWith('Chính xác');

  const resetExercise = () => {
    setAnswer('');
    setFeedback('');
    setSpeechError('');
  };

  const selectMode = (nextMode: PracticeMode) => {
    setMode(nextMode);
  };

  const changeDifficulty = (nextDifficulty: Difficulty) => {
    setDifficulty(nextDifficulty);
  };

  const startLesson = () => {
    setExerciseIndex(0);
    setCorrectCount(0);
    setCompleted(false);
    resetExercise();
    setSettingsOpen(false);
  };

  const playPronunciation = () => {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      setSpeechError('Trình duyệt này chưa hỗ trợ phát âm tự động.');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(exercise.sentence);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
    setSpeechError('');
  };

  const submitAnswer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isCorrect) return;

    if (normalizeAnswer(answer) !== normalizeAnswer(exercise.sentence)) {
      setFeedback('Chưa khớp với câu mẫu. Bạn hãy thử nghe lại nhé.');
      return;
    }

    setFeedback('Chính xác! Bạn đã hoàn thành câu này.');
    setCorrectCount((count) => count + 1);
  };

  const goToNextExercise = () => {
    if (exerciseIndex === exercises.length - 1) {
      setCompleted(true);
      return;
    }

    setExerciseIndex((index) => index + 1);
    resetExercise();
  };

  const openSettings = () => {
    setSettingsOpen(true);
  };

  return (
    <>
      <PageIntro
        eyebrow="LUYỆN TẬP MỖI NGÀY"
        title="Luyện câu."
        description="Luyện gõ bằng cùng nhóm từ và mẫu câu A1; chọn cách gợi ý và độ khó phù hợp."
        action={<ActionLink href="/units">Xem bài học mẫu</ActionLink>}
      />

      <Section
        title="Bài luyện thử · A1: Chào hỏi"
        description="Nội dung mẫu tự biên soạn. Tiến độ hiện chưa được lưu vào tài khoản."
        action={
          <button
            className={styles.practiceSecondaryButton}
            type="button"
            onClick={openSettings}
          >
            Cài đặt bài học
          </button>
        }
      >
        <Panel>
          {!completed ? (
            <div className={styles.practiceCard}>
              <div className={styles.practiceProgress}>
                <Tag>
                  CÂU {exerciseIndex + 1}/{exercises.length}
                </Tag>
                <span>
                  {difficulty === 'basic'
                    ? 'Cơ bản · các cụm theo thứ tự'
                    : 'Nâng cao · cả câu'}
                </span>
              </div>

              <div className={styles.practicePrompt}>
                {mode === 'default' ? (
                  <p>
                    <strong>Nghĩa:</strong> {exercise.meaning}
                  </p>
                ) : (
                  <p>Chế độ ẩn nghĩa · nghe câu tiếng Anh rồi gõ lại.</p>
                )}
                <button
                  className={styles.practiceButton}
                  type="button"
                  onClick={playPronunciation}
                >
                  Nghe phát âm
                </button>
                <span className={styles.practiceHint}>
                  Phát âm mẫu dùng giọng đọc có sẵn trong trình duyệt.
                </span>
              </div>

              {difficulty === 'basic' ? (
                <div className={styles.practiceChunks}>
                  <span>Các cụm gợi ý theo đúng thứ tự:</span>
                  <div>
                    {exercise.chunks.map((chunk, index) => (
                      <span
                        className={styles.practiceChunk}
                        key={`${chunk}-${index}`}
                      >
                        {chunk}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className={styles.practiceHint}>
                  Tự gõ câu hoàn chỉnh, không có gợi ý từng cụm.
                </p>
              )}

              <form className={styles.practiceForm} onSubmit={submitAnswer}>
                <label className={styles.practiceField} htmlFor="typing-answer">
                  <span>Câu trả lời của bạn</span>
                  <input
                    autoComplete="off"
                    disabled={isCorrect}
                    id="typing-answer"
                    onChange={(event) => {
                      setAnswer(event.target.value);
                      setFeedback('');
                    }}
                    placeholder="Gõ câu tiếng Anh ở đây"
                    value={answer}
                  />
                </label>
                {feedback && (
                  <p
                    aria-live="polite"
                    className={
                      isCorrect
                        ? styles.practiceSuccess
                        : styles.practiceFeedback
                    }
                  >
                    {feedback}
                  </p>
                )}
                {speechError && (
                  <p aria-live="polite" className={styles.practiceFeedback}>
                    {speechError}
                  </p>
                )}
                <div className={styles.practiceActions}>
                  {isCorrect ? (
                    <button
                      className={styles.practiceButton}
                      type="button"
                      onClick={goToNextExercise}
                    >
                      {exerciseIndex === exercises.length - 1
                        ? 'Xem kết quả'
                        : 'Câu tiếp theo'}
                    </button>
                  ) : (
                    <button
                      className={styles.practiceButton}
                      disabled={!answer.trim()}
                      type="submit"
                    >
                      Kiểm tra câu trả lời
                    </button>
                  )}
                </div>
              </form>
            </div>
          ) : (
            <div className={styles.practiceComplete} role="status">
              <Tag>HOÀN THÀNH</Tag>
              <h3>Bạn đã luyện xong bài mẫu.</h3>
              <p>
                Bạn hoàn thành đúng {correctCount}/{exercises.length} câu trong
                lượt này.
              </p>
              <button
                className={styles.practiceButton}
                type="button"
                onClick={openSettings}
              >
                Luyện lại
              </button>
            </div>
          )}
        </Panel>
      </Section>

      <Section title="Tiến độ bài mẫu">
        <Meter
          label="Số câu trả lời đúng"
          value={Math.round((correctCount / exercises.length) * 100)}
        />
      </Section>

      <Modal
        centered
        closeOnClickOutside={false}
        closeOnEscape={false}
        onClose={() => setSettingsOpen(false)}
        opened={settingsOpen}
        size="md"
        styles={{
          body: { backgroundColor: '#fffdf7', color: '#292a24' },
          content: { backgroundColor: '#fffdf7', color: '#292a24' },
          header: { backgroundColor: '#fffdf7', color: '#292a24' },
          title: { color: '#292a24' },
        }}
        title="Cài đặt bài học"
        withCloseButton={false}
      >
        <form
          className={styles.practiceSettings}
          onSubmit={(event) => {
            event.preventDefault();
            startLesson();
          }}
        >
          <p className={styles.practiceSettingsDescription}>
            Chọn một chế độ học và độ khó trước khi bắt đầu.
          </p>

          <fieldset className={styles.practiceModeGroup}>
            <legend>Chế độ học</legend>
            <div className={styles.practiceModeOption}>
              <Checkbox
                checked={mode === 'default'}
                label="Mặc định"
                onChange={(event) => {
                  if (event.currentTarget.checked) selectMode('default');
                }}
                styles={{ label: { color: '#292a24' } }}
              />
              <span>Hiện nghĩa tiếng Việt, nghe âm và gõ lại câu.</span>
            </div>
            <div className={styles.practiceModeOption}>
              <Checkbox
                checked={mode === 'hidden-meaning'}
                label="Ẩn nghĩa"
                onChange={(event) => {
                  if (event.currentTarget.checked) {
                    selectMode('hidden-meaning');
                  }
                }}
                styles={{ label: { color: '#292a24' } }}
              />
              <span>Ẩn nghĩa tiếng Việt, chỉ nghe âm rồi gõ lại câu.</span>
            </div>
            <p className={styles.practiceHint}>
              Chọn một chế độ. Hai checkbox này loại trừ lẫn nhau.
            </p>
          </fieldset>

          <label className={styles.practiceField}>
            <span>Độ khó</span>
            <select
              value={difficulty}
              onChange={(event) =>
                changeDifficulty(event.target.value as Difficulty)
              }
            >
              <option value="basic">Cơ bản · ghép từ các cụm theo thứ tự</option>
              <option value="advanced">Nâng cao · tự gõ cả câu</option>
            </select>
          </label>

          <button
            className={styles.practiceButton}
            type="submit"
          >
            Bắt đầu học
          </button>
        </form>
      </Modal>
    </>
  );
}
