import { InlineSpeakerButton } from './SpeakerButton';
import { assetUrl } from '../utils/assetUrl';

export function ChapterCard({ chapter, speakingId, onSpeak, onOpen }) {
  const ta = chapter.titleAudio;
  const tokenId = `card-audio-${chapter.id}`;

  return (
    <article
      id={`chapter-card-${chapter.id}`}
      className="ornate-card ornate-corners chapter-card"
      onClick={() => onOpen(chapter.id)}
    >
      <div>
        <div className="chapter-thumb-wrap">
          <img
            src={assetUrl(chapter.image)}
            alt={chapter.imageTitle}
            className="chapter-thumb"
            loading="lazy"
          />
          <div className="chapter-thumb-overlay">
            <span className="book-badge">{chapter.book}</span>
            <span className="art-credit-mini">{chapter.imageTitle}</span>
          </div>
        </div>

        <div className="chapter-card-body">
          <div className="chapter-volume">{chapter.volume}</div>
          <div className="chapter-title-row">
            <h3 className="chapter-card-title">{chapter.title}</h3>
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
        <span className="read-cta">細讀 →</span>
      </div>
    </article>
  );
}
