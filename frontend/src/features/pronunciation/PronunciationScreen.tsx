'use client';

import { MockButton, PageIntro, Panel, Section, Tag } from '~/features/workspace/components/Ui';
import styles from '~/features/workspace/components/workspace.module.css';

const groups = [{ title: 'Nguyên âm', sounds: ['iː', 'ɪ', 'uː', 'ʊ', 'ɑː', 'ʌ', 'ə', 'æ'] }, { title: 'Nguyên âm đôi', sounds: ['eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'əʊ'] }, { title: 'Phụ âm', sounds: ['p', 'b', 't', 'd', 'k', 'ɡ', 'f', 'v', 'θ', 'ð', 's', 'z'] }, { title: 'Âm cuối', sounds: ['-t', '-s', '-ed', '-st'] }];

export function PronunciationScreen() {
  return <>
    <PageIntro eyebrow="LẮNG NGHE & LẶP LẠI" title="Góc phát âm." description="Khám phá cách phát âm qua từng nhóm âm và luyện tập theo nhịp riêng." />
    <div className={styles.chipRow}><span className={`${styles.chip} ${styles.chipSelected}`}>Anh-Anh</span><span className={styles.chip}>Anh-Mỹ</span></div>
    <Panel className={styles.hero}><Tag>LỘ TRÌNH PHÁT ÂM</Tag><h2>Bắt đầu với một âm.</h2><p className={styles.muted}>Từng bước làm quen với âm, từ và câu.</p><div style={{ marginTop: 16 }}><MockButton>Bắt đầu luyện</MockButton></div></Panel>
    {groups.map((group) => <Section key={group.title} title={group.title} description="Danh sách âm minh họa."><div className={styles.phonetics}>{group.sounds.map((sound) => <span className={styles.phonetic} key={sound}>/{sound}/</span>)}</div></Section>)}
  </>;
}
