import { SUNZI_CHAPTERS } from './sunziChapters';
import { PERSUASION_CHAPTERS } from './persuasionChapters';
import { ADVANCED_CHAPTERS } from './advancedChapters';
import { CULTIVATION_CHAPTERS } from './cultivationChapters';
import { STATION7_SUNZI, STATION7_ZHANGUOCE } from './station7Chapters';
import { YIJING_CHAPTERS } from './yijingChapters';
import { STATION9_GUIGUZI, STATION9_LIUTAO } from './station9Chapters';
import { SHIJIAN_CHAPTERS } from './shijianChapters';
import { CHAPTER_DIALOGUES } from './dialogues';
import { FOUR_REALMS_PART1 } from './fourRealmsPart1';
import { FOUR_REALMS_PART2 } from './fourRealmsPart2';

export const ALL_PILLS = [
  '全部錦囊',
  '向上管理',
  '談判說服',
  '曖昧進退',
  '家庭親子',
  '識人避坑',
  '優雅拒絕',
  '個人格局',
  '社交破冰',
  '深度信任',
  '決策止損',
  '主導節奏',
];

export const DAILY_SLIPS = [
  {
    id: 'baihe',
    book: '《鬼谷子・捭闔》',
    quote: '口者，心之門戶也；心者，神之主也。',
    note: '今日待人接物，不妨多留三分傾聽的空白。',
  },
  {
    id: 'ruoshui',
    book: '《道德經・上善若水》',
    quote: '水善利萬物而不爭，處眾人之所惡，故幾於道。',
    note: '不與人爭一時鋒芒，主動承擔底層實事，反而百川歸海。',
  },
  {
    id: 'wenshi',
    book: '《六韜・文師》',
    quote: '同天下之利者，則得天下。',
    note: '先想這件事如何令同行者受益，局勢自會向你傾斜。',
  },
  {
    id: 'shiji',
    book: '《孫子兵法・始計》',
    quote: '多算勝，少算不勝，而況於無算乎！',
    note: '重大抉擇前先算清底線與籌碼，勝過盲目衝鋒。',
  },
  {
    id: 'yingzhai',
    book: '《曾國藩家書・結硬寨》',
    quote: '打仗不慌不忙，先求穩當，次求變化。',
    note: '不迷信花巧捷徑，把今日最基本的一步做到極致穩妥。',
  },
  {
    id: 'zouji',
    book: '《戰國策・鄒忌諷齊王納諫》',
    quote: '吾妻之美我者，私我也；妾之美我者，畏我也；客之美我者，欲有求於我也。',
    note: '聽見一片讚美時多照一面鏡子，珍惜那個願意講真話的人。',
  },
  {
    id: 'dixi',
    book: '《鬼谷子・抵巇》',
    quote: '巇始有朕，可抵而塞，可抵而卻，可抵而息。',
    note: '趁關係或專案的裂痕還只有一毫米時，主動溫柔修補最省力。',
  },
  {
    id: 'zhizhi',
    book: '《道德經・知止不殆》',
    quote: '知足不辱，知止不殆，可以長久。',
    note: '在順風處懂得見好就收、守住身心邊界，方能走得最遠。',
  },
  {
    id: 'fanying',
    book: '《鬼谷子・反應》',
    quote: '欲聞其聲，反默；欲張，反瞼。',
    note: '越急於知道答案的時刻，越需要沉住氣靜觀。',
  },
  {
    id: 'chulong',
    book: '《戰國策・觸龍說趙太后》',
    quote: '父母之愛子，則為之計深遠。',
    note: '對方情緒緊繃時先暖場破冰，再從他最在乎的長遠未來切入。',
  },
  {
    id: 'huakai',
    book: '《曾國藩家書・花未全開》',
    quote: '花未全開月未圓，半山微醉盡餘歡。',
    note: '順境留三分餘地不求滿，逆境憑一字「挺」沉住氣熬過去。',
  },
  {
    id: 'juepian',
    book: '《鬼谷子・決篇》',
    quote: '決情定疑，萬事之機，以正亂治。',
    note: '終結內耗的最好方式，是設下期限、看清實情、落子無悔。',
  },
  {
    id: 'mougong',
    book: '《孫子兵法・謀攻》',
    quote: '不戰而屈人之兵，善之善者也。',
    note: '最高明的說服，是把對立化為彼此都能受益的共識。',
  },
  {
    id: 'faqi',
    book: '《六韜・武韜・發啟》',
    quote: '信蓋天下，然後能約天下；事而不疑，則天運不能移。',
    note: '把信用與口碑修得穩如磐石，時勢起落皆無法動搖你的底氣。',
  },
  {
    id: 'neijian',
    book: '《鬼谷子・內楗》',
    quote: '遠而親者，有陰德也；近而疏者，志不合也。',
    note: '真正長久的親近，源於不張揚的體諒與志趣相投。',
  },
  {
    id: 'fengxuan',
    book: '《戰國策・馮諼客孟嘗君》',
    quote: '狡兔有三窟，僅得免其死耳。今君有一窟，未得高枕而臥也。',
    note: '順境時替自己留好多元支點與口碑退路，方能臨危不亂。',
  },
  {
    id: 'linzhan',
    book: '《六韜・豹韜・林戰》',
    quote: '晝廣旌旗，屯陣而進，以防不測。',
    note: '身處資訊混亂的是非局，凡事透明留痕、不孤軍冒進最能自保。',
  },
  {
    id: 'xushi',
    book: '《孫子兵法・虛實》',
    quote: '故善戰者，致人而不致於人。',
    note: '安頓好自身生活重心，方能掌握關係與工作的主動節奏。',
  },
  {
    id: 'shuonan',
    book: '《韓非子・說難》',
    quote: '凡說之難，在知所說之心，可以吾說當之。',
    note: '開口勸說之前，先看清對方真正在乎什麼，避開其尊嚴逆鱗。',
  },
  {
    id: 'feiqian',
    book: '《鬼谷子・飛箝》',
    quote: '凡度權量能，所以徵遠來近。',
    note: '真誠看見對方的長處並給予肯定，是最溫柔的影響力。',
  },
  {
    id: 'liushou',
    book: '《六韜・六守》',
    quote: '富之而觀其無犯，貴之而觀其無驕。',
    note: '真正的分寸感，是在順風處仍不失溫厚與清醒。',
  },
  {
    id: 'junzheng',
    book: '《孫子兵法・軍爭》',
    quote: '其疾如風，其徐如林，侵掠如火，不動如山。',
    note: '遇急事守得住定力，見良機果斷出手，動靜皆宜。',
  },
  {
    id: 'lunjiang',
    book: '《六韜・論將》',
    quote: '勇則不可犯，智則不可亂，仁則愛人，信則不欺。',
    note: '擇友、擇偶或擇拍檔，「信」與「仁」永遠是最高底線。',
  },
  {
    id: 'shangxian',
    book: '《六韜・上賢》',
    quote: '明君審察其行，不惑於虛譽。',
    note: '聽其言不如觀其行，別被動聽的包裝遮蔽了真實判斷。',
  },
  {
    id: 'tangju',
    book: '《戰國策・唐雎不辱使命》',
    quote: '伏屍二人，流血五步，天下縞素，今日是也。',
    note: '平日待人以禮，但在核心尊嚴與原則底線上，切忌一味退讓。',
  },
  {
    id: 'huashe',
    book: '《戰國策・畫蛇添足》',
    quote: '蛇固無足，子安能為之足？為蛇足者，終亡其酒。',
    note: '既已達標或局面已穩，便應見好就收，別因多做一步毀掉成果。',
  },
  {
    id: 'wudu',
    book: '《韓非子・五蠹》',
    quote: '世異則事異，事異則備變。',
    note: '別抱著過往的偶然紅利當成鐵律，環境已變，方法便須跟著迭代。',
  },
  {
    id: 'zuozhan',
    book: '《孫子兵法・作戰》',
    quote: '兵聞拙速，未睹巧之久也。故兵貴勝，不貴久。',
    note: '與其追求完美卻拖垮銳氣，不如先拿八十分成果快速推進止損。',
  },
  {
    id: 'jiubian',
    book: '《孫子兵法・九變》',
    quote: '途有所不由，地有所不爭；智者之慮，必雜於利害。',
    note: '順境時多想三分風險，逆境時多看三分生機，並敢放棄無謂之爭。',
  },
  {
    id: 'yongjian',
    book: '《孫子兵法・用間》',
    quote: '先知者，不可取於鬼神，必取於人，知敵之情者也。',
    note: '重大抉擇前別靠猜想或運氣，多向有真實經驗的過來人核實一手實情。',
  },
  {
    id: 'qianlong',
    book: '《易經・乾卦》',
    quote: '潛龍勿用；見龍在田；君子終日乾乾，夕惕若。',
    note: '看清自己此刻身處哪個階段：未成氣候時沉心蓄力，嶄露頭角後更須警醒。',
  },
  {
    id: 'kunshuang',
    book: '《易經・坤卦》',
    quote: '履霜，堅冰至。積善之家，必有餘慶。',
    note: '危機與福報皆非一朝一夕；早察第一層薄霜，並日日累積厚道與誠信。',
  },
  {
    id: 'qiangwa',
    book: '《易經・謙卦》',
    quote: '天道虧盈而益謙；君子以裒多益寡，稱物平施。',
    note: '心裡有山、外表如地，越有實力越放低姿態，方能六爻皆吉。',
  },
  {
    id: 'cangqi',
    book: '《易傳・繫辭》',
    quote: '君子藏器於身，待時而動，何不利之有？',
    note: '平日安靜打磨真本事不張揚，關鍵先機一現便不俟終日果斷出手。',
  },
  {
    id: 'pitai',
    book: '《易經・否泰》',
    quote: '無平不陂，無往不復；安而不忘危，存而不忘亡。',
    note: '順境時預留安全邊際不揮霍，逆境時守住定力與底線靜待轉機。',
  },
  {
    id: 'jiaren',
    book: '《易經・家人卦》',
    quote: '風自火出，家人；君子以言有物，而行有恆。',
    note: '治家與帶隊無他訣：說話務實算數，做事原則一貫，家道正則萬事安。',
  },
  {
    id: 'wuhe',
    book: '《鬼谷子・忤合》',
    quote: '凡趨合倍反，計有適合。故必先自知，而後知人也。',
    note: '轉工或結伴前先徹底看懂自己的底盤，離開消耗場，走進真正合拍的舞台。',
  },
  {
    id: 'quanpian',
    book: '《鬼谷子・權篇》',
    quote: '與智者言依於博，與辨者言依於要，與貴者言依於勢。',
    note: '開口前先量清對象的頻道與關注點，一句直擊要害勝過長篇大論。',
  },
  {
    id: 'yingxu',
    book: '《六韜・盈虛》',
    quote: '天下熙熙，一盈一虛，一治一亂。明君在盛世而自約。',
    note: '順風豐盈時切忌膨脹揮霍，守住簡樸自律與安全儲備，方能穿越週期。',
  },
  {
    id: 'lijun',
    book: '《六韜・勵軍》',
    quote: '將冬不服裘，夏不操扇，雨不張蓋；將不身服禮，無以知士卒之寒暑。',
    note: '無論帶隊還是持家，唯有親身同甘共苦、體恤對方冷暖，才能贏得真正凝聚力。',
  },
  {
    id: 'zhangliang',
    book: '《史記・張良圯上納履》',
    quote: '孺子可教矣！後五日平明，與我會此。',
    note: '關鍵時刻按住一時意氣與傲氣，才接得住真正高人的點撥與大局。',
  },
  {
    id: 'jiangxianghe',
    book: '《史記・將相和》',
    quote: '吾所以為此者，以先國家之急而後私讎也。',
    note: '把共同大局與家和擺在個人面子前面，對手也能化為最強拍檔。',
  },
  {
    id: 'xiaohe',
    book: '《史記・蕭何月下追韓信》',
    quote: '諸將易得耳。至如信者，國士無雙。',
    note: '識出真正不可替代的良才與知己時，別吝惜格局與誠意，果斷力保珍惜。',
  },
  {
    id: 'fanli',
    book: '《史記・范蠡功成身退》',
    quote: '蜚鳥盡，良弓藏；狡兔死，走狗烹。',
    note: '在掌聲最響亮的高峰懂得適時轉身與交棒，方能活出最自在的下半場。',
  },
  {
    id: 'qiongbian',
    book: '《易傳・繫辭下傳》',
    quote: '易窮則變，變則通，通則久。',
    note: '別把上個時代的舊招抱成鐵律；瓶頸初現時主動疏通變革，方能行穩致遠。',
  },
  {
    id: 'liuci',
    book: '《易傳・繫辭下傳》',
    quote: '中心疑者其辭枝，吉人之辭寡，躁人之辭多。',
    note: '聽言觀心以辨虛實，更把自己修成不浮躁搶白、言簡而重的篤定吉人。',
  },
  {
    id: 'tongxin',
    book: '《易傳・繫辭上傳》',
    quote: '二人同心，其利斷金；言行，君子之樞機。',
    note: '日常管好一時氣話、守住言行樞機，自能聚攏同心如蘭的真拍檔與好伴侶。',
  },
  {
    id: 'jiugua',
    book: '《易傳・繫辭下傳》',
    quote: '作《易》者，其有憂患乎？履，德之基也；謙，德之柄也。',
    note: '遇逆境憂患時莫慌亂，由腳踏實地、謙退復初與損益九階一步步穩住底氣。',
  },
  {
    id: 'chuaimo',
    book: '《鬼谷子・揣摩》',
    quote: '古之善用天下者，必量天下之權，而揣諸侯之情。',
    note: '開口前先體察對方未明言的顧慮與渴望，一句入心勝過長篇推銷。',
  },
  {
    id: 'wenfa',
    book: '《六韜・文伐》',
    quote: '因之，慎其所處，輔其所樂，以緩其急。',
    note: '遇強硬阻力切忌正面硬撞，以柔化剛、先卸防備，局勢自然鬆動。',
  },
];

const BASE_CHAPTERS = [
  // ======================== 鬼谷子（5篇） ========================
  {
    id: 'baihe',
    bookId: 'guiguzi',
    book: '鬼谷子',
    volume: '卷之壹 · 對話進退',
    title: '捭闔第一',
    titleAudio: {
      audioId: 'baihe',
      word: '捭闔',
      jyutping: 'baai2 hap6',
      homophone: '擺合',
      tts: '擺合',
    },
    tagline: '一開一合之間，洞見人心的進退節奏',
    hook: '真正的說服，從不在於步步緊逼，而在於留一分空白，讓對方心甘情願道出本心。',
    pills: ['談判說服', '曖昧進退', '向上管理'],
    image: 'images/mayuan-spring.jpg',
    imageTitle: '南宋・馬遠《山徑春行圖》',
    imageCredit: '台北故宮博物院藏 · 公共領域',
    historyNote:
      '相傳鬼谷子隱居於雲夢山鬼谷，門下蘇秦、張儀縱橫列國。全書以〈捭闔〉開篇，將人際遊說比作天地陰陽開合，強調「先察而後言」的節奏美學。',
    quoteAudioId: 'quote-baihe',
    fullQuoteTTS:
      '擺合者，道之大化，說之變也。必預審其變化。口者，心之門戶也；心者，神之主也。',
    quoteSegments: [
      { text: '「' },
      { text: '捭闔', glossKey: 'baihe' },
      { text: '者，道之大化，說之變也。必' },
      { text: '豫審', glossKey: 'yushen' },
      { text: '其變化。口者，心之門戶也；心者，神之主也。」' },
    ],
    glossary: {
      baihe: {
        audioId: 'baihe',
        word: '捭闔',
        jyutping: 'baai2 hap6',
        homophone: '擺合',
        tts: '擺合',
        meaning:
          '「捭」為撥開、引導表達；「闔」為閉合、靜觀收斂。一開一合，乃掌握對話節奏的核心。',
      },
      yushen: {
        audioId: 'yushen',
        word: '豫審',
        jyutping: 'jyu6 sam2',
        homophone: '預審',
        tts: '預審',
        meaning:
          '預先審察與覺察，於局勢尚未明朗前便洞察人心微細的轉向。',
      },
    },
    translation:
      '一開一合，是天地萬物運行的自然律動，亦是言語溝通最精微的變化。開口以前，須先靜察局勢與情緒流向。言語是心靈的門戶，唯有懂得在適當時機開啟話題、又在關鍵處留白靜聽，方能窺見對方的真實意圖與底線。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '向上管理・談判籌碼',
        headline: '先問後答，讓提案精準落在決策者的關切點',
        body: '爭取資源、談薪或向上匯報時，切忌一見面便傾囊相授、過早亮出底牌。先以「捭」的姿態提出開放式問題，探清上司或合作方最擔憂的風險與優先序；待對方透露核心顧慮後，再以「闔」精準收束方案，將你的訴求自然化作對方的解方。',
        action:
          '下次重要會議中，先提出兩個釐清目標的問題，待對方回應後再亮出你的提案。',
      },
      love: {
        label: '感情經營',
        tag: '曖昧節奏・親密對話',
        headline: '懂得留白，情感方能在尊重與張力間自然升溫',
        body: '親密關係中，急於追問或單向傾倒情緒，往往會令對方本能築起防線。善用「捭闔」之道，是在彼此放鬆時溫和敞開自己的心意（捭），說完後給予對方消化與回應的空間（闔）。不逼問即時答案，反而更能引出對方發自內心的靠近。',
        action:
          '意見不合時，溫和表達你的感受後，留給彼此半日沉澱，避免在情緒高點逼出結論。',
      },
      friendship: {
        label: '交友識人',
        tag: '社交破冰・辨別真偽',
        headline: '少說三分、多聽七分，品性自會於言談間顯露',
        body: '初識新朋友或評估合作夥伴時，不必急著交心表態。適度拋出輕鬆而有層次的話題，靜觀對方如何談論不在場的人、如何面對分歧。你愈從容傾聽，對方的修養與分寸便愈在言談間不言自明。',
        action:
          '聚會時練習做「提問的引導者」，細聽對方言行是否一致，再決定深交程度。',
      },
    },
    boundary:
      '捭闔之術，貴在通情達理，而非工於心計。唯有懷抱誠意與自重，進退之間方能既護自身周全，亦成彼此之誼。',
  },
  {
    id: 'fanying',
    bookId: 'guiguzi',
    book: '鬼谷子',
    volume: '卷之貳 · 察言觀色',
    title: '反應第二',
    titleAudio: {
      audioId: 'fanjian',
      word: '反瞼',
      jyutping: 'faan2 lim5',
      homophone: '反臉（古通斂）',
      tts: '反斂',
    },
    tagline: '以言為釣，從對方的回應映照真實心意',
    hook: '愈想聽清他人的真實想法，愈要按捺急躁；靜水方能如鏡，映照萬物本相。',
    pills: ['識人避坑', '談判說服', '曖昧進退'],
    image: 'images/mayuan-plum.jpg',
    imageTitle: '南宋・馬遠《高士觀梅圖》',
    imageCredit: '普林斯頓大學藝術博物館藏 · 公共領域',
    historyNote:
      '〈反應〉取「反覆映照」之意，如以古鏡照影、以言辭釣回應。縱橫家常藉沉默與反問，令對方在不設防中表露真實立場。',
    quoteAudioId: 'quote-fanying',
    fullQuoteTTS:
      '欲聞其聲，反墨；欲張，反斂；欲高，反下；欲取，反與。',
    quoteSegments: [
      { text: '「欲聞其聲，' },
      { text: '反默', glossKey: 'fanmo' },
      { text: '；欲張，' },
      { text: '反瞼', glossKey: 'fanjian' },
      { text: '；欲高，反下；欲取，反與。」' },
    ],
    glossary: {
      fanmo: {
        audioId: 'fanmo',
        word: '反默',
        jyutping: 'faan2 mak6',
        homophone: '反墨',
        tts: '反墨',
        meaning:
          '反而保持沉默安靜。適度停頓能促使對方補充細節，說出原本猶豫未講的實話。',
      },
      fanjian: {
        audioId: 'fanjian',
        word: '反瞼',
        jyutping: 'faan2 lim5',
        homophone: '反臉（古通「斂」）',
        tts: '反斂',
        meaning:
          '「瞼」在此古通「斂」（今亦常讀 gim2「檢」），意為收斂鋒芒、暫時縮小聲勢，使對方卸下戒心而顯露全貌。',
      },
    },
    translation:
      '想要聽見對方真正的聲音，反而要保持沉默；想要看清全局的展開，反而要先收斂鋒芒。凡事一味硬問往往只得到客套與防備，唯有透過反向的從容與節制，方能令對方在無壓力的狀態下吐露真心。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '面試評估・合作避坑',
        headline: '關鍵時刻停頓三秒，往往能聽見最真實的底細',
        body: '無論面試新團隊或談合作條件，當對方給出含糊承諾（如「之後一定補償你」），不必急於反駁或打圓場，只需微笑安靜停頓三秒，再輕聲補一句：「可以具體說說執行方式嗎？」適度的沉默與反向確認，能迅速辨別誠意與空話。',
        action:
          '在談判或面試時，對方說完後刻意多靜默兩秒，觀察對方主動補充的細節。',
      },
      love: {
        label: '感情經營',
        tag: '試探心意・化解冷戰',
        headline: '想確認對方是否在乎，看他於靜默時的自然反應',
        body: '在感情裏不斷追問「你究竟怎麼想」，常令伴侶感到窒息而敷衍應付。試著收起審問的姿態，放慢節奏把注意力放回自身生活；當壓力退去，對方是否主動牽掛、主動修復，便是比千言萬語更誠實的答案。',
        action:
          '放下一次原本想連環追問的訊息，給彼此空間，靜觀對方的真實行動。',
      },
      friendship: {
        label: '交友識人',
        tag: '辨別虛實・人際留白',
        headline: '不急著反駁誇飾之辭，真誠與浮誇自會分明',
        body: '若遇見剛認識便過分熱情、滿口人脈與承諾的人，無須當場拆穿，也不必急著附和。只需溫和傾聽、偶爾回溯他先前說過的細節；真誠之人前後如一，浮誇之人往往在二次印證間露出破綻。',
        action:
          '遇見過度殷勤的新朋友時，保持禮貌微笑與觀察期，以時間印證其言行。',
      },
    },
    boundary:
      '「反應」是為了看清事實、免受蒙蔽，而非以冷暴力考驗人心。待看清對方誠意後，亦應報以坦蕩與真誠。',
  },
  {
    id: 'neijian',
    bookId: 'guiguzi',
    book: '鬼谷子',
    volume: '卷之參 · 遠近親疏',
    title: '內楗第三',
    titleAudio: {
      audioId: 'neijian',
      word: '內楗',
      jyutping: 'noi6 gin6',
      homophone: '內健',
      tts: '內健',
    },
    tagline: '洞悉遠近親疏之理，建立牢不可破的深層信任',
    hook: '人與人的距離從不由朝夕相對決定；心意相合而默默體諒，千里之外亦如咫尺。',
    pills: ['深度信任', '向上管理', '曖昧進退'],
    image: 'images/fuchun-mountains.jpg',
    imageTitle: '元・黃公望《富春山居圖》（剩山圖局部）',
    imageCredit: '傳世名畫 · 公共領域',
    historyNote:
      '「楗」原指門栓與鎖鑰。「內楗」比喻用真誠理解與隱微善意，從內在牢牢扣合彼此的信任，使流言與距離皆難以離間。',
    quoteAudioId: 'quote-neijian',
    fullQuoteTTS:
      '君臣上下之事，有遠而親，近而疏。故遠而親者，有陰德也；近而疏者，志不合也。',
    quoteSegments: [
      { text: '「君臣上下之事，有遠而親，近而疏。……故遠而親者，有' },
      { text: '陰德', glossKey: 'yinde' },
      { text: '也；近而疏者，志不合也。」' },
    ],
    glossary: {
      yinde: {
        audioId: 'yinde',
        word: '陰德',
        jyutping: 'jam1 dak1',
        homophone: '陰得',
        tts: '陰得',
        meaning:
          '默默施予、不張揚邀功的善意與體諒。在別人最需要而無人察覺之處雪中送炭，最能締結深厚信任。',
      },
    },
    translation:
      '上下級與人際相處之間，常有人身處遠方卻彼此極為親信，亦有人日日相對卻心生疏離。之所以相隔千里仍然親厚，是因為平日存有不張揚的善意與體恤；之所以近在咫尺反而漸行漸遠，則是因為價值觀與內在追求早已背道而馳。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '深度信任・關鍵盟友',
        headline: '少在人前邀功，多在幕後替關鍵夥伴補位兜底',
        body: '真正令上司與核心同事牢記一輩子的，往往不是你在會議室裏高談闊論，而是某次危機時你安靜幫他補上疏漏、且事後絕不四處張揚。這種不求即時掌聲的「陰德」，正是建立職場深層信任最穩固的鎖鑰。',
        action:
          '留意團隊中一個容易被忽略的風險環節，主動默默妥善處理，不邀功、只呈結果。',
      },
      love: {
        label: '感情經營',
        tag: '長久親密・同頻共振',
        headline: '維繫長遠感情的，不是黏在一起，而是志趣與體諒',
        body: '許多伴侶同住一屋簷下卻愈發無話可說（近而疏），正因忽略了彼此的成長步調，只剩下瑣事與計較。善用「內楗」之道，是在日常細節裏不著痕跡地照顧對方疲憊，並定期深談彼此對未來的憧憬，讓兩顆心始終同向而行。',
        action:
          '本週替伴侶默默完成一件他一直拖著沒空處理的小事，並約一次不滑手機的散步深聊。',
      },
      friendship: {
        label: '交友識人',
        tag: '君子之交・雪中送炭',
        headline: '錦上添花易忘，低谷時的一句靜靜相伴難忘',
        body: '真正珍貴的摯友，未必天天聯絡，卻總在你最迷惘或失意時安靜伸出援手。別為「久未見面」而焦慮，把心力留給真正志同道合的朋友，在對方人生起伏時送上一份不喧嘩的真誠關懷，交情便能歷久彌新。',
        action:
          '聯絡一位許久未見、最近正經歷轉折的朋友，單純關心他的近況而不帶任何目的。',
      },
    },
    boundary:
      '建立深層信任切忌以「秘密結黨」或「討好犧牲」換取。彼此志同道合、互敬互重，信任才會清澈而長久。',
  },
  {
    id: 'feiqian',
    bookId: 'guiguzi',
    book: '鬼谷子',
    volume: '卷之伍 · 讚譽立信',
    title: '飛箝第五',
    titleAudio: {
      audioId: 'feiqian',
      word: '飛箝',
      jyutping: 'fei1 kim4',
      homophone: '飛鉗',
      tts: '飛鉗',
    },
    tagline: '先見其長、以誠讚之，令對方欣然敞開合作之門',
    hook: '最高明的影響力，是先真誠看見他人的光芒並說出口，讓對方在被欣賞中願意與你同行。',
    pills: ['社交破冰', '談判說服', '向上管理'],
    image: 'images/qingming-scroll.jpg',
    imageTitle: '《清明上河圖》人間百態長卷（局部）',
    imageCredit: '傳世市井長卷 · CC0 公共領域',
    historyNote:
      '「飛」即美言稱譽、令其欣悅飛揚；「箝」即順勢牽引、締結合作。鬼谷子深諳人性渴望被看見，先以真誠讚美破冰，再以實力促成共識。',
    quoteAudioId: 'quote-feiqian',
    fullQuoteTTS: '凡踱權量能，所以徵遠來近。引勾鉗之辭，飛而鉗之。',
    quoteSegments: [
      { text: '「凡' },
      { text: '度權量能', glossKey: 'duoquan' },
      { text: '，所以徵遠來近。……引' },
      { text: '鉤箝', glossKey: 'gouqian' },
      { text: '之辭，飛而箝之。」' },
    ],
    glossary: {
      duoquan: {
        audioId: 'duoquan',
        word: '度權量能',
        jyutping: 'dok6 kyun4 loeng4 nang4',
        homophone: '踱權量能',
        tts: '踱權量能',
        meaning:
          '「度」此處作量度解，粵音讀 dok6（非 dou6）。意指先準確估量對方的實力、專長與最引以為傲的領域。',
      },
      gouqian: {
        audioId: 'gouqian',
        word: '鉤箝',
        jyutping: 'ngau1 kim4',
        homophone: '勾鉗',
        tts: '勾鉗',
        meaning:
          '溫和而精準地拋出肯定與共鳴之語，引導對方敞開心胸、自然進入對話與合作節奏。',
      },
    },
    translation:
      '凡要連結遠方的人才或拉近身邊的關係，必先準確衡量對方的長處與能力所在。透過具體而真誠的稱讚，令對方感受到自己被真正讀懂與重視，進而在愉悅信任的氛圍下，順勢展開深入交流與合作。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '跨部求助・向上溝通',
        headline: '讚美要落在「具體細節」上，遠比空泛奉承更有力量',
        body: '向別部門資深同事請教或求助時，別只說「你好厲害，幫我看看」。先細看他過往作品，精準肯定其中一處別人忽略的巧思（如「你上次簡報把風險拆成三層，令財務部立刻點頭，非常佩服」），再順勢請益，對方往往會傾囊相授。',
        action:
          '今天對一位同事說出一句「具體到某個細節」的真誠肯定，避免泛泛而談。',
      },
      love: {
        label: '感情經營',
        tag: '正向回饋・情感滋養',
        headline: '被伴侶看見並具體欣賞的瞬間，是關係最暖的養分',
        body: '感情相處久了，人常習慣把對方做得好的地方視為理所當然，卻把小缺點無限放大。善用「飛箝」的溫暖一面：經常把你欣賞對方的性格細節與默默付出說出口，當對方在你身邊感受到被崇拜與珍視，自然更願為這段關係傾注溫柔。',
        action:
          '今晚向伴侶真誠說出一件他最近做得很好、令你心安的具體小事。',
      },
      friendship: {
        label: '交友識人',
        tag: '社交破冰・贏得好感',
        headline: '陌生場合最快拉近距離的方法，是發現對方熱愛的事',
        body: '初進新圈子不知如何開口時，不必急著展示自己有多優秀。留心觀察對方談起什麼話題時眼神發亮——可能是某項嗜好、某段經歷或審美品味——順勢給予由衷的欣賞與好奇提問，陌生感很快便會化作惺惺相惜。',
        action:
          '下次認識新朋友時，刻意找出對方一個值得欣賞的特質，並在自然處真誠稱讚。',
      },
    },
    boundary:
      '「飛箝」之核心在「誠」不在「諛」。虛情假意的阿諛奉承終會令人反感，唯有發自內心的欣賞，才配得上君子之交。',
  },
  {
    id: 'chuaimo',
    bookId: 'guiguzi',
    book: '鬼谷子',
    volume: '卷之柒 · 洞微知著',
    title: '揣摩第七',
    titleAudio: {
      audioId: 'chuaimo',
      word: '揣摩',
      jyutping: 'ceoi2 mo1',
      homophone: '取摸',
      tts: '揣摩',
    },
    tagline: '先讀懂他人的痛點與渴望，再順勢而為',
    hook: '世上最難打動人的，是只講自己想說的理；最易入心的，是先讀懂對方未說出口的憂。',
    pills: ['向上管理', '曖昧進退', '談判說服'],
    image: 'images/qianli-detail.jpg',
    imageTitle: '北宋・王希孟《千里江山圖》青綠重巒',
    imageCredit: '北京故宮博物院藏 · 公共領域',
    historyNote:
      '「揣情」與「摩意」乃《鬼谷子》最精妙的心法組合：先靜觀全盤形勢如覽千里山河，再於細微處體察人心喜懼。',
    quoteAudioId: 'quote-chuaimo',
    fullQuoteTTS:
      '古之善用天下者，必量天下之權，而揣諸侯之情。摩之符也，內符者，揣之主也。',
    quoteSegments: [
      { text: '「古之善用天下者，必量天下之權，而' },
      { text: '揣', glossKey: 'chuai' },
      { text: '諸侯之情。……' },
      { text: '摩之符', glossKey: 'mofu' },
      { text: '也，內符者，揣之主也。」' },
    ],
    glossary: {
      chuai: {
        audioId: 'chuai',
        word: '揣',
        jyutping: 'ceoi2',
        homophone: '取（亦讀 cyun2「喘」）',
        tts: '取',
        meaning:
          '量度、細心估量之意。指先在內心靜察各方的處境、顧忌與真實渴望。',
      },
      mofu: {
        audioId: 'mofu',
        word: '摩之符',
        jyutping: 'mo1 zi1 fu4',
        homophone: '摸之扶',
        tts: '摩之符',
        meaning:
          '「摩」為順勢輕探；「符」如兵符相合，指言語與行動恰好契合對方內心的節拍。',
      },
    },
    translation:
      '善於成事者，必先衡量局勢的輕重，再細心體察當事人的內心情感與隱憂。「揣」是在內心靜靜估量對方所重與所畏；「摩」則是順著這份理解，以溫和自然的方式切入互動，令彼此心意相契、水到渠成。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '向上溝通・跨部協作',
        headline: '把你的專業成果，翻譯成對方最在乎的語言',
        body: '跨部門推進專案時，對方拒絕配合往往不是針對你，而是擔心承擔額外風險。先「揣」清對方的績效指標與壓力來源，再以「摩」的方式從減輕其負擔切入——當你幫對方解了近憂，他自然樂於成就你的遠景。',
        action:
          '請求他部門協助前，先寫下「這件事能替對方解決哪一個痛點」，作為開場第一句。',
      },
      love: {
        label: '感情經營',
        tag: '深層共鳴・體貼入微',
        headline: '真正的懂得，是看見對方強裝鎮定背後的疲憊',
        body: '伴侶抱怨瑣事時，表面在說是非，內心往往是在尋求安撫與站在同一陣線的篤定。與其急著分析對錯、給出理性教導，不如先「揣」摩其當下最需要的是陪伴還是建議，順勢給予溫柔承接，隔閡便會悄然消融。',
        action:
          '下次伴侶傾訴煩惱時，先問一句：「你此刻想我靜靜陪你聊聊，還是陪你一起想辦法？」',
      },
      friendship: {
        label: '交友識人',
        tag: '分寸拿捏・高情商相處',
        headline: '送禮與讚美皆貴在契合其心，而非昂貴浮誇',
        body: '維繫長久友誼，不在於頻密寒暄，而在於記得對方在意的小事。細心留意朋友的興趣、近期掛心之事，偶爾一句恰如其分的問候或一本正中下懷的好書，遠勝千篇一律的客套應酬。',
        action:
          '記下身邊摯友最近提過的一件小小心願，在合適時機不著痕跡地給予支持。',
      },
    },
    boundary:
      '揣摩人心是為了生出同理與體貼，切忌以此迎合失格、或操弄他人軟肋。懂得他人，同時更要守住本心。',
  },

  // ======================== 姜太公六韜（5篇） ========================
  {
    id: 'wenshi',
    bookId: 'liutao',
    book: '六韜 · 文韜',
    volume: '卷之壹 · 格局立身',
    title: '文師第一',
    titleAudio: {
      audioId: 'liutao',
      word: '六韜',
      jyutping: 'luk6 tou1',
      homophone: '六滔',
      tts: '六滔',
    },
    tagline: '太公渭水垂釣，以共贏格局吸引同頻之人',
    hook: '與其焦慮追逐他人的目光，不如先修好自己的餌與格局；大魚自會循流而至。',
    pills: ['個人格局', '向上管理', '深度信任'],
    image: 'images/taigong-fishing.jpg',
    imageTitle: '專屬宋韻水墨《太公渭水垂釣圖》',
    imageCredit: '華夏策略學・訂製宣紙水墨畫',
    historyNote:
      '周文王出獵渭水之濱，遇姜太公垂釣。太公以「釣魚三理」喻治世之道，指出唯「同天下之利」方能匯聚賢才與民心。',
    quoteAudioId: 'quote-wenshi',
    fullQuoteTTS:
      '天下非一人之天下，乃天下之天下也。同天下之利者，則得天下；善天下之利者，則失天下。',
    quoteSegments: [
      { text: '「天下非一人之天下，乃天下之天下也。' },
      { text: '同天下之利', glossKey: 'tongli' },
      { text: '者，則得天下；' },
      { text: '擅', glossKey: 'shan' },
      { text: '天下之利者，則失天下。」' },
    ],
    glossary: {
      tongli: {
        audioId: 'tongli',
        word: '同天下之利',
        jyutping: 'tung4 tin1 haa6 zi1 lei6',
        homophone: '同天下之利',
        tts: '同天下之利',
        meaning:
          '與眾人共享長遠的成果、舞台與成長空間，使同行者皆願齊心協力。',
      },
      shan: {
        audioId: 'shan',
        word: '擅',
        jyutping: 'sin6',
        homophone: '善',
        tts: '善',
        meaning:
          '獨佔、專斷之意。凡事只顧獨攬好處而排擠眾人，終必失道寡助。',
      },
    },
    translation:
      '姜太公在渭水邊以釣道喻世道：真正的吸引力從不靠盲目奔波討好，而在於能否建立令多方受益的價值格局。凡事只圖一己獨佔者終將失勢；唯有懂得共享成果、成全彼此之人，貴人、機會與真心才會循流而至。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '個人品牌・團隊格局',
        headline: '能與人共享功勞者，往往最先成為局中核心',
        body: '真正穩固的職場地位，從不靠搶功或藏私換來。當你在專案順利時大方肯定團隊的付出、主動整理可複用的經驗分享給同事，你的價值便會從「能幹的單兵」升級為「不可或缺的核心樞紐」，長遠的晉升與信任自會隨之而來。',
        action:
          '在下次專案結案時，公開點名並感謝兩位在幕後支援你的同事。',
      },
      love: {
        label: '感情經營',
        tag: '長期吸引・雙向滋養',
        headline: '最深沉的吸引力，是讓對方與你同行時看見更好的自己',
        body: '長久的親密關係並非一方卑微迎合，亦非一方壓倒另一方的佔有。先安穩修煉自身的生活質感與內在秩序，同時讓伴侶在你身旁感到安心、被欣賞與被成全——當彼此都在關係裏愈加舒展，愛便無須刻意費力維繫。',
        action:
          '保留每週專屬的自我成長時光，同時真誠肯定伴侶近期的閃光之處。',
      },
      friendship: {
        label: '交友識人',
        tag: '優質人脈・價值流動',
        headline: '高質素的友誼，始於不急於索取的善意流動',
        body: '別總在有求於人時才匆忙聯絡。平日懂得隨手分享好資源、替朋友牽線合適的機會、在低潮時安靜陪伴；當你本身便是一處溫暖豐盈的所在，志同道合的良師益友自會長留身畔。',
        action:
          '今天主動向一位欣賞的朋友分享一篇對他有啟發的文章或資訊，不附帶任何請求。',
      },
    },
    boundary:
      '共贏之道絕非無底線犧牲。分享成果之前，先看清對方是否懂得珍惜與互惠，把善意留給值得同行之人。',
  },
  {
    id: 'liushou',
    bookId: 'liutao',
    book: '六韜 · 文韜',
    volume: '卷之參 · 識人底線',
    title: '六守第三',
    titleAudio: {
      audioId: 'liushou',
      word: '六守',
      jyutping: 'luk6 sau2',
      homophone: '六首',
      tts: '六守',
    },
    tagline: '在利益與情緒考驗下，看清一個人的品格底色',
    hook: '順境裏的溫文爾雅人人皆能扮出；唯有在利益、界線與壓力前，人的真實底色方才顯現。',
    pills: ['識人避坑', '個人格局', '優雅拒絕'],
    image: 'images/suzhou-garden.jpg',
    imageTitle: '蘇州拙政園・水榭古亭實景古蹟',
    imageCredit: 'Wikimedia Commons · CC BY-SA 4.0',
    historyNote:
      '《六韜・六守》提出「仁、義、忠、信、勇、謀」六大準則，更附上「富之、貴之、付之、使之、危之」的實境試人法，堪稱古代最務實的識人手冊。',
    quoteAudioId: 'quote-liushou',
    fullQuoteTTS:
      '人君有六守、三寶。六守者：仁、義、忠、信、勇、謀。富之而觀其無犯，貴之而觀其無驕。',
    quoteSegments: [
      { text: '「人君有' },
      { text: '六守', glossKey: 'liushou' },
      { text: '、三寶。六守者：仁、義、忠、信、勇、謀。……' },
      { text: '富之而觀其無犯', glossKey: 'fuzhi' },
      { text: '，貴之而觀其無驕。」' },
    ],
    glossary: {
      liushou: {
        audioId: 'liushou',
        word: '六守',
        jyutping: 'luk6 sau2',
        homophone: '六首',
        tts: '六守',
        meaning:
          '仁愛、道義、忠誠、信用、勇氣、謀略六項立身根本，缺一則難托大事。',
      },
      fuzhi: {
        audioId: 'fuzhi',
        word: '富之而觀其無犯',
        jyutping: 'fu3 zi1 ji4 gun1 kei4 mou4 faan6',
        homophone: '富之而官其無飯',
        tts: '富之而觀其無犯',
        meaning:
          '給予資源與好處時，觀察他是否仍守規矩、不越界，不因一時得利而忘本。',
      },
    },
    translation:
      '姜太公指出，無論修身或擇人，皆須堅守仁、義、忠、信、勇、謀六大根本。識人不能只聽其平日美言，更要觀察他在得利時是否守分寸、在得意時是否不驕縱、在面對誘惑與責任時是否仍能守諾。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '揀選拍檔・授權識人',
        headline: '委以重任之前，先以小事與分寸測試其擔當',
        body: '挑選合夥人或重點培養的團隊成員時，別只看簡歷亮麗與口才流利。先透過一件有明確期限的小專案，觀察他出錯時是否推諉、得功時是否獨攬、面對灰色地帶是否仍守底線——「信」與「義」過關，才值得長期託付。',
        action:
          '展開長期合作前，先設一個短週期試跑任務，觀察對方的履約誠信與溝通品質。',
      },
      love: {
        label: '感情經營',
        tag: '擇偶觀察・長期信任',
        headline: '熱戀看心動，長久看人品底線與情緒修養',
        body: '評估一段關係能否走遠，不妨留意三個日常切面：他對服務人員與弱者的態度（見其仁）、發生分歧時是否仍尊重你的界線（見其義）、答應過的小事是否落實（見其信）。溫柔或許會隨新鮮感淡去，品格卻會成為漫長歲月的底氣。',
        action:
          '檢視一段關係時，把「說了什麼」與「在壓力下做了什麼」分開衡量。',
      },
      friendship: {
        label: '交友識人',
        tag: '過濾損友・守護邊界',
        headline: '看一個人值不值得深交，看他如何對待你的界線',
        body: '真正的好友，在你表達不方便或拒絕時，會體諒而非施壓；只圖索取的人，卻會在一次小小的拒絕後顯露不耐或情緒勒索。及早透過日常小事看清對方對邊界的尊重程度，能為自己省去無數內耗。',
        action:
          '對不合理的請求溫和說一次「這次不方便」，從對方反應判斷這段交情的純度。',
      },
    },
    boundary:
      '以「六守」察人之餘，更應先以此自省。唯有自己先成為守信重義之人，方有底氣吸引同等格調的夥伴。',
  },
  {
    id: 'shangxian',
    bookId: 'liutao',
    book: '六韜 · 文韜',
    volume: '卷之拾 · 辨偽防損',
    title: '上賢第十',
    titleAudio: {
      audioId: 'shangxian',
      word: '上賢',
      jyutping: 'soeng6 jin4',
      homophone: '尚言',
      tts: '尚賢',
    },
    tagline: '洞悉「六賊七害」，識破虛名偽裝與消耗型人物',
    hook: '世間最耗人心力的，從不是明面上的對手，而是披著熱心與虛名外衣的暗中損耗者。',
    pills: ['識人避坑', '優雅拒絕', '向上管理'],
    image: 'images/forbidden-corner.jpg',
    imageTitle: '北京故宮西北角樓與護城河古蹟',
    imageCredit: 'Wikimedia Commons · CC BY-SA 3.0',
    historyNote:
      '「上」古通「尚」，推崇賢才之意。姜太公細數朝堂「六賊、七害」，警示執政者切莫被花言巧語與浮誇虛名迷惑，須以實行驗證人心。',
    quoteAudioId: 'quote-shangxian',
    fullQuoteTTS:
      '王者有六賊、七害。無智略大謀，而重賞尊爵之故，曉幸於外，王者謹勿使為帳。',
    quoteSegments: [
      { text: '「王者有' },
      { text: '六賊', glossKey: 'liuzei' },
      { text: '、七害。……無智略大謀，而重賞尊爵之故，' },
      { text: '僥倖', glossKey: 'jiaoxing' },
      { text: '於外，王者謹勿使為將。」' },
    ],
    glossary: {
      liuzei: {
        audioId: 'liuzei',
        word: '六賊',
        jyutping: 'luk6 caak6',
        homophone: '六宅',
        tts: '六宅',
        meaning:
          '指六種暗中侵蝕團體風氣與信任的偽君子或投機者，例如結黨營私、誇大虛名、散播流言離間等。',
      },
      jiaoxing: {
        audioId: 'jiaoxing',
        word: '僥倖',
        jyutping: 'hiu1 hang6',
        homophone: '曉幸（正音）',
        tts: '曉幸',
        meaning:
          '粵語正音讀 hiu1 hang6。指欠缺真實謀略與準備，只圖投機冒進、企圖靠運氣博取名利。',
      },
    },
    translation:
      '任何組織與圈子，皆潛藏著侵蝕根基的「六賊」與「七害」——其中最危險的，莫過於沒有真才實學卻熱衷博取虛名、投機僥倖之人。明智之人待人處事，必以長期的實際行動為準繩，絕不因一時的好聽說辭而輕易託付重任。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '職場防雷・識破畫餅',
        headline: '遠離只談宏大願景、卻從不承擔具體責任的投機者',
        body: '職場上常有善於自我包裝、滿口新詞卻從不落實細節的同事，甚至藉拉幫結派製造焦慮。面對這類人物，切忌正面撕破臉，只需把所有交接與分工白紙黑字留痕——當事情回到客觀數據與交付期限，虛名便無所遁形。',
        action:
          '凡涉及重要分工與承諾，會後發一封簡短確認電郵或訊息，溫和留下書面共識。',
      },
      love: {
        label: '感情經營',
        tag: '識破空話・保護真心',
        headline: '愛不在誓言有多動聽，而在微小承諾是否次次兌現',
        body: '剛陷入一段關係時，最容易被華麗的甜言蜜語與「未來藍圖」打動。〈上賢〉提醒我們「審察其行，不惑虛譽」：看他是否記得你的過敏忌口、答應的事有沒有放在心上、低潮時願不願意真實分擔——行動才是最誠實的愛意。',
        action:
          '觀察一段新關係三個月，專注記錄對方「做到的事」，而非只聽他「說過的情話」。',
      },
      friendship: {
        label: '交友識人',
        tag: '淨化圈子・辨識損友',
        headline: '愛在你面前搬弄是非之人，轉身亦會在別處談論你',
        body: '社交圈中最典型的消耗型人物，往往熱衷打探隱私、製造小圈子對立，令你每次聚會後都感到疲憊不安。察覺此類苗頭，只需保持禮貌淺交、絕不交託個人軟肋，把寶貴的時間與真心留給清澈坦蕩的朋友。',
        action:
          '若有人在聚會中頻頻說他人長短，不附和、不傳話，微笑轉移話題即可。',
      },
    },
    boundary:
      '學會辨偽設防，是為了保護自己的清淨與精力，切莫因此變得多疑刻薄；對真誠坦蕩之人，依然值得報以溫暖。',
  },
  {
    id: 'wenfa',
    bookId: 'liutao',
    book: '六韜 · 武韜',
    volume: '卷之拾伍 · 柔道化局',
    title: '文伐第十五',
    titleAudio: {
      audioId: 'wenfa',
      word: '文伐',
      jyutping: 'man4 fat6',
      homophone: '文罰',
      tts: '文罰',
    },
    tagline: '不硬碰硬，以節奏與柔韌化解僵局與消耗',
    hook: '上等的破局之道，從不靠正面硬撼兩敗俱傷，而是靜靜改寫局勢重心，令阻礙自然消解。',
    pills: ['優雅拒絕', '談判說服', '個人格局'],
    image: 'images/obsidian-weiqi.jpg',
    imageTitle: '專屬策略畫作《玄墨流金弈棋山勢圖》',
    imageCredit: '華夏策略學・訂製策略意象畫',
    historyNote:
      '〈文伐〉列舉十二種不靠刀兵硬撼的柔性謀策，體現兵家「全勝不爭」的格局。於現代生活，重在以柔韌邊界化解無謂消耗。',
    quoteAudioId: 'quote-wenfa',
    fullQuoteTTS: '因其所喜，以順其志。凡此十二節，備武之具也。',
    quoteSegments: [
      { text: '「因其所喜，以' },
      { text: '順其志', glossKey: 'shunzhi' },
      { text: '；……凡此十二節，' },
      { text: '備武之具', glossKey: 'beiwu' },
      { text: '也。」' },
    ],
    glossary: {
      shunzhi: {
        audioId: 'shunzhi',
        word: '順其志',
        jyutping: 'seon6 kei4 zi3',
        homophone: '順其智',
        tts: '順其志',
        meaning:
          '不與對方正面的鋒芒硬撞，先順應表層情緒與節奏，再於無形中引導局勢走向。',
      },
      beiwu: {
        audioId: 'beiwu',
        word: '備武之具',
        jyutping: 'bei6 mou5 zi1 geoi6',
        homophone: '備舞之具',
        tts: '備武之具',
        meaning:
          '原指以軟實力先行布局、避免慘烈硬戰；引申至現代，即「以柔克剛、減少無謂衝突」。',
      },
    },
    translation:
      '《六韜・文伐》的核心精神在於「不戰而屈人之兵」的柔性思維：凡遇強勢施壓或僵持不下之局，正面硬撞往往耗盡元氣。懂得避開對方的情緒鋒芒，先穩住節奏、轉移焦點並累積自身籌碼，常能在兵不血刃之間扭轉被動局面。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '優雅拒絕・化解對立',
        headline: '面對卸責或強壓，用「肯定目標＋列明代價」柔韌擋回',
        body: '當同事或上司臨時塞來不合理工作，直接冷臉拒絕易傷和氣，默默硬吞又損己利。運用「文伐」的柔性轉化：先順其意肯定這件事的重要性，再平靜攤開目前排程，請對方決定要延後哪一項原有任務——既未失禮，亦成功守住自身邊界。',
        action:
          '下次想拒絕臨時加派時，試用句式：「這個方向很好，若本週優先做它，A 項目會順延三天，你看這樣安排合適嗎？」',
      },
      love: {
        label: '感情經營',
        tag: '柔化爭執・避開硬碰硬',
        headline: '爭吵時贏了道理，往往會輸掉彼此的心',
        body: '親密關係最忌在情緒氣頭上針鋒相對、翻舊帳較勁。當感覺對話開始升溫，不妨先柔聲肯定對方在意的出發點（如「我知道你也是著緊我們」），瞬間卸去對立的鋒芒；待雙方語氣緩和，再溫和談論具體解法，遠比硬碰硬有效得多。',
        action:
          '情緒即將爆發時，先說一句「我明白你現在很著急，我們先喝杯水再慢慢談」。',
      },
      friendship: {
        label: '交友識人',
        tag: '體面疏離・減少內耗',
        headline: '對不再同頻的關係，無須翻臉，淡然拉開距離即可',
        body: '成年人的社交智慧，在於懂得「不撕破臉的遠離」。對於長期消耗你情緒、價值觀漸行漸遠的關係，不必激烈辯論誰對誰錯，只需逐漸降低回應頻率、禮貌而克制地收束交集，讓關係如潮水般平靜退場，留住彼此最後一份體面。',
        action:
          '面對消耗型社交邀約，不編造複雜藉口，只溫和簡潔回覆「近期行程較滿，祝你們玩得開心」。',
      },
    },
    boundary:
      '現代化借鑑《文伐》，取其「避實擊虛、化干戈為玉帛」的柔韌智慧，絕不可用於暗中中傷或挑撥離間。',
  },
  {
    id: 'lunjiang',
    bookId: 'liutao',
    book: '六韜 · 龍韜',
    volume: '卷之拾玖 · 領導與自省',
    title: '論將第十九',
    titleAudio: {
      audioId: 'lunjiang',
      word: '論將',
      jyutping: 'leon6 zoeng3',
      homophone: '論帳',
      tts: '論帳',
    },
    tagline: '「五材十過」照見性格長短，既是識人清單，更是修身明鏡',
    hook: '每個人的優點過度延伸，往往正是他最易失足的盲點；懂得自省十過，方成大器。',
    pills: ['個人格局', '識人避坑', '深度信任'],
    image: 'images/fankuan-mountains.jpg',
    imageTitle: '北宋・范寬《溪山行旅圖》',
    imageCredit: '台北故宮博物院藏 · 公共領域',
    historyNote:
      '《六韜・龍韜・論將》以「五材（勇、智、仁、信、忠）」立標竿，更精闢剖析十種過猶不及的性格弱點，歷代統帥與管理者皆奉為案頭鏡鑑。',
    quoteAudioId: 'quote-lunjiang',
    fullQuoteTTS:
      '將有五材十過。所謂五材者，勇、智、仁、信、忠也。勇則不可犯，智則不可亂，仁則愛人，信則不欺，忠則無二心。',
    quoteSegments: [
      { text: '「將有' },
      { text: '五材', glossKey: 'wucai' },
      { text: '十過。所謂五材者，勇、智、仁、信、忠也。勇則不可犯，智則不可亂，仁則愛人，信則不欺，忠則無二心。」' },
    ],
    glossary: {
      wucai: {
        audioId: 'wucai',
        word: '五材',
        jyutping: 'ng5 coi4',
        homophone: '五財',
        tts: '五財',
        meaning:
          '勇氣、智慧、仁愛、誠信、忠誠五項核心素養；而「十過」則提醒「剛勇易衝動、急躁易中計、貪心易被誘」等十種性格盲點。',
      },
    },
    translation:
      '能擔當大任之人，須兼具五種核心素養：有勇氣而不畏強權，有智慧而臨危不亂，有仁心而體恤他人，講誠信而不欺瞞，重忠誠而始終如一。與此同時，更須時刻警覺「十過」——例如過度剛猛反而易怒失策、過於急躁反而易落圈套。',
    scenarios: {
      career: {
        label: '職場應用',
        tag: '帶隊識人・自我覺察',
        headline: '用人用其所長，同時為彼此的性格盲點設好護欄',
        body: '帶領團隊或與人合夥時，切忌強求完美全才。果敢衝鋒的同事（「勇」）往往容易忽略細節（「急而心速」），此時正適合搭配沉穩謹慎的夥伴互補。同時以「十過」反觀自己：你在壓力下最容易急躁、猶豫還是好面子？看清盲點，便少走十年彎路。',
        action:
          '寫下自己近期一次決策失誤，對照「急躁、猶豫、好勝、輕信」找出最常觸發的個人盲點。',
      },
      love: {
        label: '感情經營',
        tag: '性格互補・情緒成熟',
        headline: '接納彼此的性格原貌，把「智」與「仁」帶進親密關係',
        body: '熱戀時我們常愛上對方的「勇」（果斷有主見）或「仁」（溫柔體貼），日久卻可能被同一特質的反面困擾（固執或過度猶豫）。讀懂「五材十過」，是明白優點與缺點本為一體兩面，少一分苛責、多一分理解與溝通邊界。',
        action:
          '想一想伴侶最令你介意的一個小缺點，反過來寫下它背後其實連帶著哪一個可愛優點。',
      },
      friendship: {
        label: '交友識人',
        tag: '因人而交・各安其位',
        headline: '朋友分層相處：可共飲茶者，未必皆須共謀大事',
        body: '人生朋友各有光采，有人豁達重情（宜談心解憂），有人思維縝密（宜商議大事）。以「五材」識友，不是為了挑剔朋友，而是懂得依每個人的特質恰當相處，不對不合適的人寄託錯位的期待，友誼反而更輕鬆長久。',
        action:
          '尊重每位朋友不同的性格節奏，減少「為什麼他不像我這樣想」的無謂煩惱。',
      },
    },
    boundary:
      '「五材十過」最好的用法是八分自省、二分觀人。先修得臨危不亂之「智」與待人不欺之「信」，人生格局自會豁然開朗。',
  },
];

const ENRICHED_BASE = BASE_CHAPTERS.map((ch) => {
  const dlg = CHAPTER_DIALOGUES[ch.id];
  if (!dlg) return ch;
  return {
    ...ch,
    scenarios: {
      career: { ...ch.scenarios.career, dialogue: dlg.career },
      love: { ...ch.scenarios.love, dialogue: dlg.love },
      friendship: { ...ch.scenarios.friendship, dialogue: dlg.friendship },
    },
  };
});

const GUIGUZI_BASE = ENRICHED_BASE.filter((c) => c.bookId === 'guiguzi');
const LIUTAO_BASE = ENRICHED_BASE.filter((c) => c.bookId === 'liutao');
const GUIGUZI_ADV = ADVANCED_CHAPTERS.filter((c) => c.bookId === 'guiguzi');
const LIUTAO_ADV = ADVANCED_CHAPTERS.filter((c) => c.bookId === 'liutao');

const FOUR_REALMS_MAP = {
  ...FOUR_REALMS_PART1,
  ...FOUR_REALMS_PART2,
};

const FAMILY_FEATURED_IDS = new Set([
  'chulong',
  'zouji',
  'dixi',
  'shuonan',
  'wenfa',
  'neijian',
  'liushou',
  'linzhan',
  'baihe',
  'chuaimo',
]);

const RAW_LEGACY_CHAPTERS = [
  ...GUIGUZI_BASE,
  ...GUIGUZI_ADV,
  ...LIUTAO_BASE,
  ...LIUTAO_ADV,
  ...SUNZI_CHAPTERS,
  ...PERSUASION_CHAPTERS,
];

const ENRICHED_LEGACY = RAW_LEGACY_CHAPTERS.map((ch) => {
  const extra = FOUR_REALMS_MAP[ch.id];
  if (!extra) return ch;
  const pills =
    FAMILY_FEATURED_IDS.has(ch.id) && !ch.pills.includes('家庭親子')
      ? [...ch.pills, '家庭親子']
      : ch.pills;

  return {
    ...ch,
    pills,
    scenarios: {
      career: {
        ...ch.scenarios.career,
        label: '職場與領導',
        leadershipTip: extra.leadershipTip,
      },
      love: {
        ...ch.scenarios.love,
        label: '感情經營',
      },
      friendship: {
        ...ch.scenarios.friendship,
        label: '交友與修心',
        innerCalmTip: extra.innerCalmTip,
      },
      family: extra.family,
    },
  };
});

const GUIGUZI_ORDER = [
  'baihe',
  'fanying',
  'neijian',
  'dixi',
  'feiqian',
  'wuhe',
  'chuaimo',
  'quanpian',
  'juepian',
];
const LIUTAO_ORDER = [
  'wenshi',
  'liushou',
  'yingxu',
  'shangxian',
  'faqi',
  'wenfa',
  'lunjiang',
  'lijun',
  'linzhan',
];
const SUNZI_ORDER = ['shiji', 'zuozhan', 'mougong', 'xushi', 'junzheng', 'jiubian', 'yongjian'];

const GUIGUZI_ALL = [
  ...ENRICHED_LEGACY.filter((c) => c.bookId === 'guiguzi'),
  ...STATION9_GUIGUZI,
].sort((a, b) => GUIGUZI_ORDER.indexOf(a.id) - GUIGUZI_ORDER.indexOf(b.id));

const LIUTAO_ALL = [
  ...ENRICHED_LEGACY.filter((c) => c.bookId === 'liutao'),
  ...STATION9_LIUTAO,
].sort((a, b) => LIUTAO_ORDER.indexOf(a.id) - LIUTAO_ORDER.indexOf(b.id));

const SUNZI_ALL = [...ENRICHED_LEGACY.filter((c) => c.bookId === 'sunzi'), ...STATION7_SUNZI].sort(
  (a, b) => SUNZI_ORDER.indexOf(a.id) - SUNZI_ORDER.indexOf(b.id)
);

export const CHAPTERS = [
  ...GUIGUZI_ALL,
  ...LIUTAO_ALL,
  ...SUNZI_ALL,
  ...ENRICHED_LEGACY.filter((c) => c.bookId === 'zhanguoce'),
  ...STATION7_ZHANGUOCE,
  ...CULTIVATION_CHAPTERS,
  ...YIJING_CHAPTERS,
  ...SHIJIAN_CHAPTERS,
];

