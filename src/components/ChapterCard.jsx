import { InlineSpeakerButton } from './SpeakerButton';
import { assetUrl } from '../utils/assetUrl';

export function ChapterCard({ chapter, speakingId, onSpeak, onNavigate }) {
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
          />
          <div className="chapter-thumb-overlay">
            <span className="book-badge">{chapter.book}</span>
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
          {chapter.pills.slice(0, 2).map((pill) => (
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
