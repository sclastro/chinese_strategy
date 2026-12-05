import { useState, useMemo } from 'react';
import { CHAPTERS } from '../data/chapters';
import { THIRTY_SIX_CARDS } from '../data/thirtySix';
import { SpeakerIcon } from './SpeakerButton';

function buildGlossaryEntries() {
  const seen = new Set();
  const list = [];

  // Book-name classic pronunciations first
  list.push(
    {
      key: 'book-liutao',
      word: '六韜',
      audioId: 'liutao',
      jyutping: 'luk6 tou1',
      homophone: '六滔',
      tts: '六滔',
      meaning:
        '「韜」原指藏劍之袋，引申為用兵謀略與治世大法；分文、武、龍、虎、豹、犬六卷，故名《六韜》。',
      bookId: 'liutao',
      bookLabel: '六韜',
      chapterId: 'wenshi',
      chapterTitle: '文師第一',
    },
    {
      key: 'book-guiguzi',
      word: '鬼谷子',
      audioId: 'guiguzi',
      jyutping: 'gwai2 guk1 zi2',
      homophone: '鬼谷子',
      tts: '鬼谷子',
      meaning:
        '戰國縱橫家鼻祖王詡，因隱居雲夢山鬼谷而得號，門下出蘇秦、張儀等縱橫名士，精於遊說揣摩之道。',
      bookId: 'guiguzi',
      bookLabel: '鬼谷子',
      chapterId: 'baihe',
      chapterTitle: '捭闔第一',
    }
  );
  seen.add('liutao');
  seen.add('guiguzi');

  CHAPTERS.forEach((ch) => {
    const ta = ch.titleAudio;
    if (ta && !seen.has(ta.audioId)) {
      seen.add(ta.audioId);
      list.push({
        key: `title-${ch.id}`,
        word: ta.word,
        audioId: ta.audioId,
        jyutping: ta.jyutping,
        homophone: ta.homophone,
        tts: ta.tts,
        meaning: `${ch.title}篇核心概念：${ch.tagline}。`,
        bookId: ch.bookId,
        bookLabel: ch.book.split(' · ')[0],
        chapterId: ch.id,
        chapterTitle: ch.title,
      });
    }

    Object.entries(ch.glossary || {}).forEach(([gKey, g]) => {
      if (seen.has(g.audioId)) return;
      seen.add(g.audioId);
      list.push({
        key: `${ch.id}-${gKey}`,
        word: g.word,
        audioId: g.audioId,
        jyutping: g.jyutping,
        homophone: g.homophone,
        tts: g.tts,
        meaning: g.meaning,
        bookId: ch.bookId,
        bookLabel: ch.book.split(' · ')[0],
        chapterId: ch.id,
        chapterTitle: ch.title,
      });
    });
  });

  THIRTY_SIX_CARDS.forEach((s) => {
    if (seen.has(s.audioId)) return;
    seen.add(s.audioId);
    list.push({
      key: `strat-${s.id}`,
      word: s.name,
      audioId: s.audioId,
      jyutping: s.jyutping,
      homophone: s.homophone,
      tts: s.name,
      meaning: `${s.number}（${s.category}）：${s.essence}`,
      bookId: 'thirtysix',
      bookLabel: '三十六計',
      chapterId: s.linkedChapterId,
      chapterTitle: s.linkedLabel.replace(/^深入精讀：/, ''),
    });
  });

  return list;
}

export const GLOSSARY_COUNT = buildGlossaryEntries().length;

export function GlossaryView({ speakingId, onSpeak, onNavigate }) {
  const [bookFilter, setBookFilter] = useState('all');
  const [query, setQuery] = useState('');

  const allEntries = useMemo(() => buildGlossaryEntries(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((e) => {
      if (bookFilter !== 'all' && e.bookId !== bookFilter) return false;
      if (!q) return true;
      return `${e.word} ${e.jyutping} ${e.homophone} ${e.meaning} ${e.chapterTitle}`
        .toLowerCase()
        .includes(q);
    });
  }, [allEntries, bookFilter, query]);

  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <section className="subpage-wrap fade-up" aria-labelledby="glossary-heading">
      <div className="article-topbar">
        <a href="#/" className="back-btn" onClick={(e) => handleLink(e, '#/')}>
          ← 返回首頁總覽
        </a>
        <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
          共收錄 {allEntries.length} 組古籍難字・香港粵語正音
        </span>
      </div>

      <div className="ornate-frame ornate-corners glossary-hero">
        <div className="eyebrow" style={{ marginBottom: '10px' }}>
          <span className="eyebrow-line" />
          <span>CANTONESE CLASSICAL LEXICON · 全站古文粵音總表</span>
        </div>
        <h1 id="glossary-heading" className="article-title" style={{ marginBottom: '10px' }}>
          古籍難字・香港粵語發音詞典
        </h1>
        <p style={{ margin: '0 0 20px', fontSize: '0.94rem', color: 'var(--ink-secondary)', maxWidth: '680px' }}>
          彙集八部古典典籍與《三十六計》全站生僻字及常見易讀錯正音（如「捭闔」、「乾卦」、「否泰」、「裒多益寡」、「圯上納履」、「將相和」、「范蠡」、「用間」），點選揚聲器即可收聽標準香港廣東話讀音。
        </p>

        <div className="glossary-controls">
          <div className="search-row" style={{ marginBottom: 0, flex: '1 1 260px' }}>
            <input
              type="text"
              id="glossary-search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋古字、粵拼或近音：如「圯上」「范蠡」「將相和」「否泰」「pei2」…"
              aria-label="搜尋古籍難字粵語發音"
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery('')}
                aria-label="清除搜尋"
              >
                ×
              </button>
            )}
          </div>

          <div className="pill-wrap">
            {[
              { id: 'all', label: `全部（${allEntries.length}）` },
              { id: 'guiguzi', label: '鬼谷子' },
              { id: 'liutao', label: '六韜' },
              { id: 'sunzi', label: '孫子兵法' },
              { id: 'zhanguoce', label: '戰國策・韓非子' },
              { id: 'xiuxin', label: '道德經・曾國藩' },
              { id: 'yijing', label: '易經・易傳' },
              { id: 'shijian', label: '史記・資治通鑑' },
              { id: 'thirtysix', label: '三十六計' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                className={`pill-btn ${bookFilter === b.id ? 'active' : ''}`}
                onClick={() => setBookFilter(b.id)}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className="ornate-card"
          style={{ padding: '40px', textAlign: 'center', color: 'var(--ink-muted)', marginTop: '20px' }}
        >
          找不到符合「{query}」的古籍難字。
        </div>
      ) : (
        <div className="glossary-grid">
          {filtered.map((item) => {
            const tokenId = `dict-${item.key}`;
            const isSpeaking = speakingId === tokenId;
            return (
              <article key={item.key} className="ornate-card glossary-item">
                <div>
                  <div className="glossary-item-top">
                    <h2 className="glossary-word">{item.word}</h2>
                    <button
                      type="button"
                      id={`btn-dict-${item.audioId}`}
                      className={`speak-pill ${isSpeaking ? 'speaking' : ''}`}
                      onClick={() =>
                        onSpeak({
                          tokenId,
                          audioId: item.audioId,
                          word: item.word,
                          jyutping: item.jyutping,
                          homophone: item.homophone,
                          ttsFallbackText: item.tts,
                        })
                      }
                    >
                      <SpeakerIcon size={13} />
                      <span>聽粵音</span>
                    </button>
                  </div>

                  <div className="glossary-phonetic-row">
                    <span className="jyutping-badge">{item.jyutping}</span>
                    <span className="homophone-note">近音「{item.homophone}」</span>
                  </div>

                  <p className="glossary-item-meaning">{item.meaning}</p>
                </div>

                <div className="glossary-item-foot">
                  <span className="mini-tag">{item.bookLabel}</span>
                  <a
                    href={`#/chapter/${item.chapterId}`}
                    className="read-cta"
                    onClick={(e) => handleLink(e, `#/chapter/${item.chapterId}`)}
                  >
                    見〈{item.chapterTitle}〉→
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
