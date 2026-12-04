import {
  FiBookOpen, FiCompass, FiEdit3, FiFilm, FiHeadphones, FiHome,
  FiMap, FiMessageSquare, FiSearch, FiSettings, FiTrendingUp, FiType,
} from 'react-icons/fi';

export const navigation = [
  { href: '/workspace', label: 'Tổng quan', icon: FiHome },
  { href: '/workspace/typing', label: 'Luyện câu', icon: FiEdit3 },
  { href: '/workspace/vocabulary', label: 'Từ vựng', icon: FiBookOpen },
  { href: '/workspace/grammar', label: 'Ngữ pháp', icon: FiType },
  { href: '/workspace/dictionary', label: 'Từ điển', icon: FiSearch },
  { href: '/workspace/pronunciation', label: 'Phát âm', icon: FiHeadphones },
  { href: '/workspace/reading', label: 'Đọc & dịch', icon: FiCompass },
  { href: '/workspace/videos', label: 'Video', icon: FiFilm },
  { href: '/workspace/progress', label: 'Tiến độ & bạn bè', icon: FiTrendingUp },
  { href: '/workspace/roadmap', label: 'Lộ trình', icon: FiMap },
  { href: '/workspace/ideas', label: 'Góp ý', icon: FiMessageSquare },
  { href: '/workspace/settings', label: 'Cài đặt', icon: FiSettings },
] as const;
