import { InlineSpeakerButton } from './SpeakerButton';
import { assetUrl } from '../utils/assetUrl';

export function ChapterCard({
  chapter,
  speakingId,
  isBookmarked,
  isRead,
  onToggleBookmark,
  onSpeak,
  onNavigate,
}) {
  const ta = chapter.titleAudio;
  const tokenId = `card-audio-${chapter.id}`;
  const href = `#/chapter/${chapter.id}`;

  const handleOpen = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) {
      return;
    }
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article
      id={`chapter-card-${chapter.id}`}
      className="ornate-card ornate-corners chapter-card"
      onClick={handleOpen}
    >
      <div>
        <div className="chapter-thumb-wrap">
          <img
            src={assetUrl(chapter.image)}
            alt={chapter.imageTitle}
            className="chapter-thumb"
            loading="lazy"
            decoding="async"
          />
          <div className="chapter-thumb-overlay">
            <div className="chapter-thumb-top">
              <span className="book-badge">{chapter.book}</span>
              <div className="card-status-actions">
                {isRead && <span className="read-badge">已讀</span>}
                <button
                  type="button"
                  id={`btn-bookmark-card-${chapter.id}`}
                  className={`bookmark-icon-btn ${isBookmarked ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark(chapter.id);
                  }}
                  title={isBookmarked ? '取消收藏' : '加入收藏書籤'}
                  aria-label={isBookmarked ? `取消收藏${chapter.title}` : `收藏${chapter.title}`}
                >
                  {isBookmarked ? '★' : '☆'}
                </button>
              </div>
            </div>
            <span className="art-credit-mini">{chapter.imageTitle}</span>
          </div>
        </div>

        <div className="chapter-card-body">
          <div className="chapter-volume">{chapter.volume}</div>
          <div className="chapter-title-row">
            <h3 className="chapter-card-title">
              <a
                href={href}
                className="chapter-title-link"
                onClick={handleOpen}
              >
                {chapter.title}
              </a>
            </h3>
            <InlineSpeakerButton
              id={`btn-speak-${chapter.id}`}
              label={ta.word}
              jyutping={ta.jyutping}
              isSpeaking={speakingId === tokenId}
              onClick={(e) => {
                e.stopPropagation();
                onSpeak({
                  tokenId,
                  audioId: ta.audioId,
                  word: ta.word,
                  jyutping: ta.jyutping,
                  homophone: ta.homophone,
                  ttsFallbackText: ta.tts,
                });
              }}
            />
          </div>
          <p className="chapter-hook">{chapter.hook}</p>
        </div>
      </div>

      <div className="chapter-card-footer">
        <div className="tag-row">
          <span className="mini-tag briefing-mini-pill">🎧 40秒聽書</span>
          {chapter.pills.slice(0, 1).map((pill) => (
            <span key={pill} className="mini-tag">
              {pill}
            </span>
          ))}
        </div>
        <a href={href} className="read-cta" onClick={handleOpen}>
          細讀 →
        </a>
      </div>
    </article>
  );
}
