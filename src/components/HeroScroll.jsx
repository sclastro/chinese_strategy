import { InlineSpeakerButton } from './SpeakerButton';
import { assetUrl } from '../utils/assetUrl';

export function HeroScroll({ speakingId, onSpeak, onNavigate }) {
  return (
    <section className="hero-section">
      <div className="ornate-frame ornate-corners hero-scroll">
        <div className="hero-content">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              <span>宋韻青綠・古典謀略數位館</span>
            </div>

            <h1 className="hero-title">
              讀懂古人進退之勢，
              <br />
              從容行於當代人間。
            </h1>

            <p className="hero-desc">
              精選姜子牙《六
              <span className="gloss-token">
                韜
                <InlineSpeakerButton
                  id="hero-speak-liutao"
                  label="六韜"
                  jyutping="luk6 tou1"
                  isSpeaking={speakingId === 'hero-liutao'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeak({
                      tokenId: 'hero-liutao',
                      audioId: 'liutao',
                      word: '六韜',
                      jyutping: 'luk6 tou1',
                      homophone: '六滔',
                      ttsFallbackText: '六滔',
                    });
                  }}
                />
              </span>
              》與《
              <span className="gloss-token">
                鬼谷子
                <InlineSpeakerButton
                  id="hero-speak-guiguzi"
                  label="鬼谷子"
                  jyutping="gwai2 guk1 zi2"
                  isSpeaking={speakingId === 'hero-guiguzi'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeak({
                      tokenId: 'hero-guiguzi',
                      audioId: 'guiguzi',
                      word: '鬼谷子',
                      jyutping: 'gwai2 guk1 zi2',
                      homophone: '鬼谷子',
                      ttsFallbackText: '鬼谷子',
                    });
                  }}
                />
              </span>
              》、《孫子兵法》、《戰國策・韓非子》、《易經・易傳》、《道德經・曾國藩》、《史記》與《三十六計》八部核心經典，佐以傳世名畫與華夏古蹟視野，化作優雅白話、四境實戰對話與現代心法；難字旁均設<strong>香港粵語正音</strong>，並配全站 50 篇<strong>40 秒典雅聽書</strong>。
            </p>
          </div>

          <div className="hero-actions">
            <a
              href="#/library"
              id="hero-cta-library"
              className="btn-primary"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('#/library');
              }}
            >
              進入典籍書閣（八部經典・50 篇）→
            </a>
            <a
              href="#/glossary/audio"
              id="hero-cta-audio"
              className="btn-secondary"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('#/glossary/audio');
              }}
            >
              🎧 40 秒連續聽書
            </a>
            <a
              href="#/rx"
              id="hero-cta-rx"
              className="btn-secondary"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('#/rx');
              }}
            >
              痛點即刻開方
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-painting-wrap">
            <img
              src={assetUrl('images/qianli-detail.jpg')}
              alt="北宋王希孟《千里江山圖》青綠山水局部"
              className="hero-painting"
            />
            <div className="hero-painting-veil">
              <span className="painting-caption-tag">傳世青綠長卷</span>
              <p className="painting-caption-title">北宋・王希孟《千里江山圖》</p>
              <p className="painting-caption-sub">
                北京故宮博物院藏 · 遠觀全局山勢，近察人心細微
              </p>
            </div>
          </div>

          <aside className="hero-bookmark-rail" aria-hidden="true">
            <span className="vertical-text bookmark-phrase">古為今用・明心見勢</span>
            <span
              className="seal-outline"
              style={{ padding: '6px 5px', fontSize: '0.78rem' }}
            >
              宋<br />韻
            </span>
          </aside>
        </div>
      </div>
    </section>
  );
}
