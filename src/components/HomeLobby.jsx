import { HeroScroll } from './HeroScroll';
import { assetUrl } from '../utils/assetUrl';

const BOOK_SHELF_ITEMS = [
  {
    id: 'guiguzi',
    route: '#/book/guiguzi',
    title: '《鬼谷子》',
    subtitle: '縱橫溝通・讀心・決斷',
    countLabel: '9 篇長文精讀',
    seal: '縱橫',
    desc: '一開一合洞見人心，涵蓋捭闔、反應、內楗、抵巇、飛箝、忤合、揣摩、權篇與決篇。',
    image: 'images/mayuan-spring.jpg',
  },
  {
    id: 'liutao',
    route: '#/book/liutao',
    title: '《六韜》',
    subtitle: '格局・識人・領導自保',
    countLabel: '9 篇長文精讀',
    seal: '太公',
    desc: '姜子牙治世厚德，含文師、六守、盈虛、上賢、發啟、文伐、論將、勵軍與豹韜林戰。',
    image: 'images/fankuan-mountains.jpg',
  },
  {
    id: 'sunzi',
    route: '#/book/sunzi',
    title: '《孫子兵法》',
    subtitle: '廟算決策・資源・權變先知',
    countLabel: '7 篇長文精讀',
    seal: '兵聖',
    desc: '涵蓋始計、作戰、謀攻、虛實、軍爭、九變與用間，貫通先勝、止損與先知格局。',
    image: 'images/litang-pines.jpg',
  },
  {
    id: 'zhanguoce',
    route: '#/book/zhanguoce',
    title: '《戰國策・韓非子》',
    subtitle: '歷史說服現場・進退清醒劑',
    countLabel: '7 篇故事專欄',
    seal: '說服',
    desc: '收錄鄒忌、觸龍、馮諼、唐雎、畫蛇添足與韓非說難、五蠹，附一分鐘歷史小劇場。',
    image: 'images/yanliben-bunian.jpg',
  },
  {
    id: 'xiuxin',
    route: '#/book/xiuxin',
    title: '《道德經・曾國藩》',
    subtitle: '修心定力・逆境格局',
    countLabel: '4 篇修心精讀',
    seal: '修心',
    desc: '上善若水、知止不殆、結硬寨打呆仗、花未全開月未圓——兼具鋒芒與厚德定力。',
    image: 'images/mayuan-water.jpg',
  },
  {
    id: 'yijing',
    route: '#/book/yijing',
    title: '《易經・易傳》',
    subtitle: '時位進退・十翼心法',
    countLabel: '10 篇易理精讀',
    seal: '時位',
    desc: '橫跨本經六卦與《易傳・繫辭》：乾坤謙家人、藏器待時、窮變通久、六辭觀心與憂患九卦。',
    image: 'images/wenzhengming-studio.jpg',
  },
  {
    id: 'shijian',
    route: '#/book/shijian',
    title: '《史記・資治通鑑》',
    subtitle: '真實人物・成敗鑑鏡',
    countLabel: '4 篇人物專欄',
    seal: '史鑑',
    desc: '張良圯上納履、將相和、蕭何月下追韓信與范蠡功成身退，附一分鐘歷史小劇場。',
    image: 'images/mayuan-hanjiang.jpg',
  },
  {
    id: 'thirtysix',
    route: '#/book/thirtysix',
    title: '《三十六計》',
    subtitle: '一分鐘速查・正用與反制',
    countLabel: '12 計速查錦囊',
    seal: '錦囊',
    desc: '以逸待勞、暗度陳倉、欲擒故縱、金蟬脫殼——附粵音、現代正用與防坑反制法。',
    image: 'images/chenrong-dragons.jpg',
  },
];

export function HomeLobby({
  speakingId,
  onSpeak,
  onNavigate,
  activeSlip,
  slipIndex,
  totalSlips,
  onNextSlip,
  readCount,
  totalChapters,
  glossaryCount,
}) {
  const handleLink = (e, route) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="fade-up">
      <HeroScroll
        speakingId={speakingId}
        onSpeak={onSpeak}
        onNavigate={onNavigate}
      />

      {/* Eight Classics Bookshelf At-a-Glance (4x2 Desktop, 2x4 Fold) */}
      <section
        id="bookshelf-section"
        className="lobby-section"
        aria-labelledby="bookshelf-heading"
      >
        <div className="section-head">
          <div>
            <div className="section-kicker">
              EIGHT CLASSICS · 全站藏書一眼覽
            </div>
            <h2 id="bookshelf-heading" className="section-title">
              八部古典策略與修心書架
            </h2>
          </div>
          <div className="lobby-head-right">
            <div className="progress-pill" id="reading-progress-pill">
              <span>已讀進度</span>
              <strong>
                {readCount} / {totalChapters} 篇
              </strong>
            </div>
            <a
              href="#/library"
              id="btn-lobby-all-library"
              className="read-cta"
              onClick={(e) => handleLink(e, '#/library')}
            >
              進入典籍書閣（全部藏書）→
            </a>
          </div>
        </div>

        <div className="bookshelf-grid">
          {BOOK_SHELF_ITEMS.map((book) => (
            <a
              key={book.id}
              href={book.route}
              id={`shelf-card-${book.id}`}
              className="ornate-card ornate-corners bookshelf-card"
              onClick={(e) => handleLink(e, book.route)}
            >
              <div className="bookshelf-thumb-wrap">
                <img
                  src={assetUrl(book.image)}
                  alt={book.title}
                  className="bookshelf-thumb"
                  loading="lazy"
                  decoding="async"
                />
                <div className="bookshelf-thumb-veil">
                  <span className="seal-solid bookshelf-seal">{book.seal}</span>
                  <span className="bookshelf-count">{book.countLabel}</span>
                </div>
              </div>
              <div className="bookshelf-body">
                <div className="bookshelf-sub">{book.subtitle}</div>
                <h3 className="bookshelf-title">{book.title}</h3>
                <p className="bookshelf-desc">{book.desc}</p>
                <span className="read-cta">翻閱此卷 →</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <div className="gold-divider">
        <span className="gold-divider-diamond" />
      </div>

      {/* Interactive Toolkit Shortcuts + Daily Slip */}
      <section className="lobby-lower-grid" aria-label="實戰工具與今日一策">
        <div className="lobby-tools-col">
          <div className="section-kicker" style={{ marginBottom: '6px' }}>
            PRACTICAL TOOLKIT &amp; CULTURE · 實戰工具與文化典藏
          </div>
          <h2 className="section-title" style={{ marginBottom: '16px' }}>
            按當下需要直達專區
          </h2>

          <div className="lobby-tools-grid">
            <a
              href="#/rx"
              id="home-card-rx"
              className="ornate-card ornate-corners feature-entry-card"
              onClick={(e) => handleLink(e, '#/rx')}
            >
              <div>
                <div className="feature-entry-head">
                  <span className="seal-solid feature-seal">處方</span>
                  <span className="feature-kicker">實戰解憂 · 20 帖一鍵配策</span>
                </div>
                <h3 className="feature-title">痛點處方籤</h3>
                <p className="feature-desc">
                  臨時加單、轉工內耗、曖昧拉扯、家庭磨擦——點選困擾即開「主輔雙策＋即用金句」。
                </p>
              </div>
              <span className="read-cta">立即開方 →</span>
            </a>

            <a
              href="#/quiz"
              id="home-card-quiz"
              className="ornate-card ornate-corners feature-entry-card"
              onClick={(e) => handleLink(e, '#/quiz')}
            >
              <div>
                <div className="feature-entry-head">
                  <span className="seal-outline feature-seal">自測</span>
                  <span className="feature-kicker">6 題情境 · 2 分鐘</span>
                </div>
                <h3 className="feature-title">華夏策略人格自測</h3>
                <p className="feature-desc">
                  測出你屬於「渭水垂釣」、「鬼谷捭闔」、「孫子廟算」抑或「青綠柔化」型，附專屬書單。
                </p>
              </div>
              <span className="read-cta">開始測驗 →</span>
            </a>

            <div
              id="home-card-glossary"
              className="ornate-card ornate-corners feature-entry-card"
            >
              <div>
                <div className="feature-entry-head">
                  <span className="seal-solid feature-seal">粵音</span>
                  <span className="feature-kicker">
                    {glossaryCount} 組正音 · {totalChapters} 篇 40 秒典雅聽書
                  </span>
                </div>
                <h3 className="feature-title">古籍粵音詞典與 40 秒聽書</h3>
                <p className="feature-desc">
                  全站 {totalChapters} 篇策論皆附「🎧 40 秒香港粵語典雅導讀」（支援連續連播與 6 段語速），兼備生僻字正音詞典。
                </p>
              </div>
              <div className="feature-dual-links">
                <a
                  href="#/glossary/audio"
                  id="home-link-audio-dir"
                  className="read-cta"
                  onClick={(e) => handleLink(e, '#/glossary/audio')}
                >
                  🎧 40 秒連續聽書 →
                </a>
                <a
                  href="#/glossary"
                  id="home-link-lexicon"
                  className="read-cta read-cta-muted"
                  onClick={(e) => handleLink(e, '#/glossary')}
                >
                  翻閱詞典 →
                </a>
              </div>
            </div>

            <a
              href="#/heritage"
              id="home-card-heritage"
              className="ornate-card ornate-corners feature-entry-card"
              onClick={(e) => handleLink(e, '#/heritage')}
            >
              <div>
                <div className="feature-entry-head">
                  <span className="seal-outline feature-seal">畫卷</span>
                  <span className="feature-kicker">9 大故宮與古蹟典藏</span>
                </div>
                <h3 className="feature-title">古蹟與傳世畫卷</h3>
                <p className="feature-desc">
                  依先秦、盛唐、兩宋、明清朝代脈絡細賞《千里江山圖》《步輦圖》《九龍圖》等真跡。
                </p>
              </div>
              <span className="read-cta">步入展廳 →</span>
            </a>
          </div>
        </div>

        <aside className="slip-card ornate-corners">
          <div>
            <div className="slip-header">
              <span>
                今日一策 · 抽箋（{slipIndex + 1}/{totalSlips}）
              </span>
              <button
                type="button"
                id="btn-redraw-slip"
                className="slip-redraw"
                onClick={onNextSlip}
              >
                換一箋 ↻
              </button>
            </div>
            <div className="slip-book" style={{ marginTop: '12px' }}>
              {activeSlip.book}
            </div>
            <p className="slip-quote">「{activeSlip.quote}」</p>
            <p className="slip-note">{activeSlip.note}</p>
          </div>

          <a
            href={`#/chapter/${activeSlip.id}`}
            className="slip-link"
            onClick={(e) => handleLink(e, `#/chapter/${activeSlip.id}`)}
          >
            閱讀此篇完整解讀 →
          </a>
        </aside>
      </section>
    </div>
  );
}
