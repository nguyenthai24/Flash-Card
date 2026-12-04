export interface Word {
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
  translation: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  sentence: string;
  translation: string;
  level: string;
  words: Word[];
}

// Nội dung mẫu tự biên soạn, chưa được đồng bộ với tài khoản.
export const units: Unit[] = [
  {
    id: 'greetings',
    title: 'Lời chào đầu tiên',
    description: 'Làm quen với những từ dùng khi gặp gỡ.',
    sentence: 'Nice to meet you today.',
    translation: 'Rất vui được gặp bạn hôm nay.',
    level: 'A1',
    words: [
      { word: 'hello', pronunciation: '/həˈloʊ/', meaning: 'xin chào', example: 'Hello, my friend!', translation: 'Xin chào, bạn của tôi!' },
      { word: 'friend', pronunciation: '/frend/', meaning: 'người bạn', example: 'She is my friend.', translation: 'Cô ấy là bạn của tôi.' },
      { word: 'meet', pronunciation: '/miːt/', meaning: 'gặp gỡ', example: 'We meet after school.', translation: 'Chúng tôi gặp nhau sau giờ học.' },
      { word: 'today', pronunciation: '/təˈdeɪ/', meaning: 'hôm nay', example: 'Today is a good day.', translation: 'Hôm nay là một ngày tốt lành.' },
    ],
  },
  {
    id: 'daily-life',
    title: 'Một ngày của mình',
    description: 'Kể về những hoạt động quen thuộc mỗi ngày.',
    sentence: 'I enjoy a quiet morning.',
    translation: 'Tôi thích một buổi sáng yên bình.',
    level: 'A1',
    words: [
      { word: 'morning', pronunciation: '/ˈmɔːrnɪŋ/', meaning: 'buổi sáng', example: 'I read in the morning.', translation: 'Tôi đọc sách vào buổi sáng.' },
      { word: 'breakfast', pronunciation: '/ˈbrekfəst/', meaning: 'bữa sáng', example: 'We have breakfast together.', translation: 'Chúng tôi ăn sáng cùng nhau.' },
      { word: 'walk', pronunciation: '/wɔːk/', meaning: 'đi bộ', example: 'I walk to the park.', translation: 'Tôi đi bộ đến công viên.' },
      { word: 'rest', pronunciation: '/rest/', meaning: 'nghỉ ngơi', example: 'Take a rest after work.', translation: 'Hãy nghỉ ngơi sau khi làm việc.' },
    ],
  },
  {
    id: 'around-town',
    title: 'Dạo quanh thành phố',
    description: 'Từ vựng đơn giản về những địa điểm quanh bạn.',
    sentence: 'The park is near my home.',
    translation: 'Công viên ở gần nhà tôi.',
    level: 'A1',
    words: [
      { word: 'park', pronunciation: '/pɑːrk/', meaning: 'công viên', example: 'The park has many trees.', translation: 'Công viên có nhiều cây.' },
      { word: 'street', pronunciation: '/striːt/', meaning: 'con đường', example: 'This street is quiet.', translation: 'Con đường này yên tĩnh.' },
      { word: 'library', pronunciation: '/ˈlaɪbreri/', meaning: 'thư viện', example: 'I study at the library.', translation: 'Tôi học ở thư viện.' },
      { word: 'near', pronunciation: '/nɪr/', meaning: 'gần', example: 'The shop is near here.', translation: 'Cửa hàng ở gần đây.' },
    ],
  },
];
