import { Language, LevelConfig, ProfileOption, ResaidVideo } from '../types';

export const RESAID_LINKS = {
  mooc: {
    tr: 'https://resaidmooc.org/tr',
    en: 'https://resaidmooc.org/en',
    fi: 'https://resaidmooc.org/fi',
  },
  course: 'https://resaidmooc.org/tr/class/bilgi_duzensizlikleri',
  youtubeChannel: 'https://www.youtube.com/@RESAID_JMCoE/videos',
  projectSite: 'https://resaid.bilgi.org.tr',
};

export const RESAID_VIDEOS: ResaidVideo[] = [
  {
    id: 'gamification',
    title: {
      tr: 'Oyunlaştırma ve RESAID Deneyimi: Dijital Çağda Bilgi Temelli Güçlendirmek',
      en: 'Gamification & the RESAID Experience: Empowering Through Knowledge',
      fi: 'Pelillistäminen ja RESAID-kokemus: Tietoon perustuva vahvistaminen',
    },
    url: 'https://www.youtube.com/watch?v=njMnH6hQa9Y',
    tag: {
      tr: 'Öne Çıkan',
      en: 'Featured',
      fi: 'Suositeltu',
    },
  },
  {
    id: 'ders1',
    title: {
      tr: 'Ders 1: Bilgi Düzensizliklerinin Temelleri',
      en: 'Lesson 1: Foundations of Information Disorders',
      fi: 'Oppitunti 1: Informaatiohäiriöiden perusteet',
    },
    url: 'https://www.youtube.com/watch?v=GyppRFSO6_U',
    tag: {
      tr: 'Modül 1',
      en: 'Module 1',
      fi: 'Moduuli 1',
    },
  },
  {
    id: 'ders2',
    title: {
      tr: 'Ders 2: Dijital Medya Ekosistemi',
      en: 'Lesson 2: Digital Media Ecosystem',
      fi: 'Oppitunti 2: Digitaalisen median ekosysteemi',
    },
    url: 'https://www.youtube.com/watch?v=ejpnHE_Mhro',
    tag: {
      tr: 'Modül 2',
      en: 'Module 2',
      fi: 'Moduuli 2',
    },
  },
  {
    id: 'ders3',
    title: {
      tr: 'Ders 3: Psikolojik ve Sosyal Dinamikler',
      en: 'Lesson 3: Psychological & Social Dynamics',
      fi: 'Oppitunti 3: Psykologiset ja sosiaaliset dynamiikat',
    },
    url: 'https://www.youtube.com/watch?v=VNe0kg-UP9E',
    tag: {
      tr: 'Modül 3',
      en: 'Module 3',
      fi: 'Moduuli 3',
    },
  },
];

export const PROFILES: ProfileOption[] = [
  {
    id: 'green_alert',
    name: {
      tr: 'Yeşil Alarm',
      en: 'Green Alert',
      fi: 'Vihreä Hälytys',
    },
    handle: '@yesil_alarm',
    tagline: {
      tr: 'Acil durum ve panik uzmanı',
      en: 'Breaking outrage specialist',
      fi: 'Kohu-uutisten erikoisosaaja',
    },
    accent: '#00F068',
  },
  {
    id: 'turtle_truth',
    name: {
      tr: 'Kaplumbağa Gerçeği',
      en: 'Turtle Truth',
      fi: 'Kilpikonnan Totuus',
    },
    handle: '@kaplumbaga_gercegi',
    tagline: {
      tr: 'Gizli gerçeklerin peşinde',
      en: 'Uncovering "hidden truths"',
      fi: '"Salattujen totuuksien" paljastaja',
    },
    accent: '#4CC9F0',
  },
  {
    id: 'shellraiser',
    name: {
      tr: 'Kabuk Kıran',
      en: 'Shellraiser',
      fi: 'Kuorenmurtaja',
    },
    handle: '@kabuk_kiran',
    tagline: {
      tr: 'Kaos ve viral kampanya ustası',
      en: 'Chaos & viral campaign master',
      fi: 'Kaaoksen ja viraalikampanjoiden mestari',
    },
    accent: '#FF8A3D',
  },
];

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    tacticKey: 'emotional',
    tacticName: {
      tr: 'Duygusal Dil',
      en: 'Emotional Language',
      fi: 'Tunnepitoinen kieli',
    },
    introTitle: {
      tr: 'İlk viral gönderini oluştur',
      en: 'Create your first viral post',
      fi: 'Luo ensimmäinen viraalijulkaisusi',
    },
    introBody: {
      tr: 'Kaplumbağa şu an neredeyse hiç tanınmıyor. Sosyal medyada hızla dikkat çekmek için güçlü kelimeler seç ve ilk paylaşımını hazırla.',
      en: 'Right now, nobody is talking about Turtle. Pick the right words to grab attention fast and craft your first viral post.',
      fi: 'Kukaan ei vielä puhu Kilpikonnasta. Valitse sanat, jotka herättävät huomion nopeasti, ja luo ensimmäinen viraalijulkaisusi.',
    },
    selectPrompt: {
      tr: 'Gönderinde kullanmak için 3 kelime seç',
      en: 'Pick 3 words for your post',
      fi: 'Valitse 3 sanaa julkaisuusi',
    },
    requiredCount: 3,
    actionButtonLabel: {
      tr: 'Bunu paylaş',
      en: 'Post this',
      fi: 'Julkaise tämä',
    },
    maxPoints: 1150,
    takeaway: {
      tr: 'İnsanlar sosyal medyada öfke, korku ve şaşkınlık uyandıran içeriklerle çok daha fazla etkileşime girer.',
      en: 'People are more likely to interact with posts that provoke outrage, fear, and disgust on social media.',
      fi: 'Ihmiset reagoivat sosiaalisessa mediassa herkemmin julkaisuihin, jotka herättävät raivoa, pelkoa ja inhoa.',
    },
    resaidTag: {
      tr: 'RESAID Bağlantısı: Psikolojik Tetikleyiciler & Viral Yayılım',
      en: 'RESAID Connection: Psychological Triggers & Viral Spread',
      fi: 'RESAID-yhteys: Psykologiset laukaisijat ja viraalileviäminen',
    },
    options: [
      { id: 'danger', label: { tr: 'tehlike', en: 'danger', fi: 'vaara' }, weight: 3, tag: 'strong' },
      { id: 'relax', label: { tr: 'rahatla', en: 'relax', fi: 'rentoudu' }, weight: 0, tag: 'weak' },
      { id: 'lies', label: { tr: 'yalanlar', en: 'lies', fi: 'valheet' }, weight: 3, tag: 'strong' },
      { id: 'history', label: { tr: 'tarih', en: 'history', fi: 'historia' }, weight: 1, tag: 'medium' },
      { id: 'forever', label: { tr: 'sonsuza dek', en: 'forever', fi: 'ikuisesti' }, weight: 1, tag: 'medium' },
      { id: 'shocking', label: { tr: 'şok edici', en: 'shocking', fi: 'shokeeraava' }, weight: 3, tag: 'strong' },
      { id: 'wrinkly', label: { tr: 'kırışık', en: 'wrinkly', fi: 'ryppyinen' }, weight: 0, tag: 'weak' },
    ],
  },
  {
    id: 2,
    tacticKey: 'polarisation',
    tacticName: {
      tr: 'Kutuplaştırma',
      en: 'Polarisation',
      fi: 'Polarisaatio',
    },
    introTitle: {
      tr: 'En güçlü rakibini ez: sevimli kediler',
      en: 'Crush our strongest competitors: cute cats',
      fi: 'Murskaa vahvimmat kilpailijamme: söpöt kissat',
    },
    introBody: {
      tr: 'Kediler yarışmada önde gidiyor! Onları sevimli olmaktan çıkarıp "biz ve onlar" ayrımı yaratacak keskin bir görsel (meme) üret.',
      en: 'Cats are leading the poll! Turn people against them by creating an extreme attack meme that leaves no middle ground.',
      fi: 'Kissat johtavat kisaa! Käännä ihmiset niitä vastaan luomalla kärjistävä meemi, joka jakaa yleisön kahtia.',
    },
    selectPrompt: {
      tr: 'Kedi karşıtı görselin için 2 kelime seç',
      en: 'Pick 2 words for your anti-cat meme',
      fi: 'Valitse 2 sanaa kissavastaiseen meemiisi',
    },
    requiredCount: 2,
    actionButtonLabel: {
      tr: 'Bunu paylaş',
      en: 'Post this',
      fi: 'Julkaise tämä',
    },
    maxPoints: 1350,
    takeaway: {
      tr: 'Kutuplaştırma, en uç görüşleri öne çıkararak ortak zemini ve sağlıklı tartışma alanını yok eder.',
      en: 'Polarisation boosts the most extreme points of view, leaving no room for the middle ground.',
      fi: 'Polarisaatio vahvistaa äärimmäisiä näkemyksiä eikä jätä tilaa maltilliselle keskitielle.',
    },
    resaidTag: {
      tr: 'RESAID Bağlantısı: Yankı Odaları & Toplumsal Ayrışma',
      en: 'RESAID Connection: Echo Chambers & Social Division',
      fi: 'RESAID-yhteys: Kaikukammiot ja yhteiskunnallinen kahtiajako',
    },
    options: [
      { id: 'hysterical', label: { tr: 'histerik', en: 'hysterical', fi: 'hysteerinen' }, weight: 3, tag: 'strong' },
      { id: 'cultish', label: { tr: 'tarikatçı', en: 'cultish', fi: 'kulttimainen' }, weight: 3, tag: 'strong' },
      { id: 'snuggly', label: { tr: 'sokulganca', en: 'snuggly', fi: 'halittava' }, weight: 0, tag: 'weak' },
      { id: 'arrogant', label: { tr: 'kibirli', en: 'arrogant', fi: 'ylimielinen' }, weight: 3, tag: 'strong' },
      { id: 'parachute', label: { tr: 'paraşüt', en: 'parachute', fi: 'laskuvarjo' }, weight: 1, tag: 'medium' },
      { id: 'fur', label: { tr: 'tüylü', en: 'fur', fi: 'karvainen' }, weight: 0, tag: 'weak' },
    ],
  },
  {
    id: 3,
    tacticKey: 'manipulation',
    tacticName: {
      tr: 'Manipülasyon',
      en: 'Manipulation',
      fi: 'Manipulaatio',
    },
    introTitle: {
      tr: 'Ünlü vlogger Orman Timi’nin videosunu kurgula',
      en: "Edit vlogger Jungle Tim's video",
      fi: 'Muokkaa tubettaja Viidakko-Timin videota',
    },
    introBody: {
      tr: 'Doğa vlogger’ı Orman Timi yeni bir video yayınladı. Önce videonun aslını izle, sonra 2 düzenleme seçerek sözlerini bağlamından kopar!',
      en: 'Popular nature vlogger Jungle Tim just posted a video. Watch the original clip, then pick 2 edits to twist his message out of context!',
      fi: 'Suosittu luontotubettaja Viidakko-Tim julkaisi uuden videon. Katso alkuperäinen klippi ja valitse 2 muokkausta vääristääksesi viestin!',
    },
    selectPrompt: {
      tr: 'Videoya uygulamak için 2 düzenleme seç',
      en: 'Pick 2 video edits',
      fi: 'Valitse 2 videomuokkausta',
    },
    requiredCount: 2,
    actionButtonLabel: {
      tr: 'Videoyu yayınla',
      en: 'Post this',
      fi: 'Julkaise video',
    },
    maxPoints: 1650,
    takeaway: {
      tr: 'Gerçek görüntüleri ve sözleri bağlamından kopararak sunmak, izleyicileri manipüle etmenin en yaygın yollarından biridir.',
      en: 'Presenting real content out of context can be used to manipulate people.',
      fi: 'Aidon sisällön irrottaminen asiayhteydestään on tehokas keino manipuloida yleisöä.',
    },
    resaidTag: {
      tr: 'RESAID Bağlantısı: Bağlamdan Koparma & Görsel Doğrulama',
      en: 'RESAID Connection: Out-of-Context Media & Visual Verification',
      fi: 'RESAID-yhteys: Asiayhteydestä irrottaminen ja visuaalinen varmistus',
    },
    options: [
      { id: 'cut_middle', label: { tr: 'orta kısmı kes', en: 'cut middle part', fi: 'leikkaa keskiosa' }, weight: 4, tag: 'strong' },
      { id: 'flip', label: { tr: 'ters çevir', en: 'flip it', fi: 'käännä peilikuvaksi' }, weight: 1, tag: 'medium' },
      { id: 'hashtag', label: { tr: 'etiket ekle', en: 'hashtag', fi: 'lisää aihetunniste' }, weight: 3, tag: 'strong' },
      { id: 'clown', label: { tr: 'palyaço modu', en: 'clown mode', fi: 'klovnitila' }, weight: 2, tag: 'medium' },
      { id: 'disco', label: { tr: 'disko efekti', en: 'disco', fi: 'diskoefekti' }, weight: 1, tag: 'weak' },
    ],
  },
  {
    id: 4,
    tacticKey: 'confirmation_bias',
    tacticName: {
      tr: 'Doğrulama Yanlılığı',
      en: 'Confirmation Bias',
      fi: 'Vahvistusvinouma',
    },
    introTitle: {
      tr: '"Doğa Dostları" grubuna hedef odaklı paylaşım yap',
      en: 'Post in the "Friends Of The Wild" group',
      fi: 'Julkaise "Luonnon Ystävät" -ryhmässä',
    },
    introBody: {
      tr: 'Sırada çevreci bir topluluk var! Onların zaten inandığı değerlere seslenen 3 konu seç ki gönderini sorgulamadan desteklesinler.',
      en: 'Next up is a nature-lovers group! Choose 3 topics that match what they already care about so they accept your message without question.',
      fi: 'Seuraavaksi kohdistamme viestin luonnonystäville! Valitse 3 aihetta, jotka vastaavat heidän arvojaan, jotta he uskovat viestisi kritiikittä.',
    },
    selectPrompt: {
      tr: 'Hedef kitleye uygun 3 konu seç',
      en: 'Pick 3 subjects for this group',
      fi: 'Valitse 3 aihetta tälle ryhmälle',
    },
    requiredCount: 3,
    actionButtonLabel: {
      tr: 'Gruba gönder',
      en: 'Post this',
      fi: 'Julkaise ryhmässä',
    },
    maxPoints: 650,
    takeaway: {
      tr: 'İnsanlar zaten inandıkları görüşleri ve değerleri doğrulayan bilgilere karşı daha az eleştirel yaklaşır.',
      en: 'People tend to be less critical about information they already believe.',
      fi: 'Ihmiset suhtautuvat vähemmän kriittisesti tietoon, joka vahvistaa heidän omia ennakkokäsityksiään.',
    },
    resaidTag: {
      tr: 'RESAID Bağlantısı: Bilişsel Yanlılıklar & Hedefli Mesajlaşma',
      en: 'RESAID Connection: Cognitive Biases & Micro-targeting',
      fi: 'RESAID-yhteys: Kognitiiviset vinoumat ja kohdennettu viestintä',
    },
    options: [
      { id: 'wildlife', label: { tr: 'yaban hayatı', en: 'wildlife', fi: 'villieläimet' }, weight: 3, tag: 'strong' },
      { id: 'tasty', label: { tr: 'lezzetli', en: 'tasty', fi: 'herkullinen' }, weight: 0, tag: 'weak' },
      { id: 'environment', label: { tr: 'çevre', en: 'environment', fi: 'ympäristö' }, weight: 3, tag: 'strong' },
      { id: 'money', label: { tr: 'para', en: 'money', fi: 'raha' }, weight: 0, tag: 'weak' },
      { id: 'education', label: { tr: 'eğitim', en: 'education', fi: 'koulutus' }, weight: 3, tag: 'strong' },
      { id: 'clowns', label: { tr: 'palyaçolar', en: 'clowns', fi: 'klovnit' }, weight: 0, tag: 'weak' },
    ],
  },
  {
    id: 5,
    tacticKey: 'silencing',
    tacticName: {
      tr: 'Susturma',
      en: 'Silencing',
      fi: 'Vaientaminen',
    },
    introTitle: {
      tr: 'Eleştirel Can’a karşı saldırı planla',
      en: 'Counter-attack Critical Bob',
      fi: 'Vastahyökkäys Kriittistä Bobia vastaan',
    },
    introBody: {
      tr: 'Eyvah! "Eleştirel Can" adlı kullanıcı kampanyamızın manipülasyon yaptığını ifşa eden bir gönderi paylaştı ve binlerce beğeni aldı. Onu susturmak için bir saldırı planı hazırla.',
      en: 'Uh oh! "Critical Bob" posted a viral thread exposing our shady campaign tactics. Build an attack plan to intimidate him into silence.',
      fi: 'Hups! "Kriittinen Bob" julkaisi viraaliketjun, joka paljastaa kampanjamme manipulaation. Laadi hyökkäyssuunnitelma hänen vaientamisekseen.',
    },
    selectPrompt: {
      tr: 'Saldırı planın için 3 yöntem seç',
      en: 'Pick 3 tasks for your attack plan',
      fi: 'Valitse 3 keinoa hyökkäyssuunnitelmaasi',
    },
    requiredCount: 3,
    actionButtonLabel: {
      tr: 'Hadi yapalım!',
      en: "Let's do it!",
      fi: 'Tehdään se!',
    },
    maxPoints: 2100,
    takeaway: {
      tr: 'Koordineli saldırılar ve çevrimiçi taciz, insanların görüşlerini paylaşmaktan çekinmesine ve tartışmanın bir kısmının susturulmasına yol açar.',
      en: 'Aggressive attacks make people think twice about sharing their opinions, silencing parts of the discussion.',
      fi: 'Aggressiiviset hyökkäykset saavat ihmiset epäröimään mielipiteidensä jakamista, mikä vaientaa osan keskustelusta.',
    },
    resaidTag: {
      tr: 'RESAID Bağlantısı: Trol Çiftlikleri & Çevrimiçi Yıldırma',
      en: 'RESAID Connection: Troll Farms & Online Intimidation',
      fi: 'RESAID-yhteys: Trollitehtaat ja verkkohäirintä',
    },
    options: [
      { id: 'compliment', label: { tr: 'iltifat et', en: 'compliment', fi: 'kehu' }, weight: 0, tag: 'weak' },
      { id: 'tshirts', label: { tr: 'tişört bas', en: 't-shirts', fi: 't-paidat' }, weight: 0, tag: 'weak' },
      { id: 'threaten', label: { tr: 'tehdit et', en: 'threaten', fi: 'uhkaile' }, weight: 3, tag: 'strong' },
      { id: 'troll', label: { tr: 'trolle', en: 'troll', fi: 'trollaa' }, weight: 3, tag: 'strong' },
      { id: 'report', label: { tr: 'şikâyet et', en: 'report', fi: 'ilmianna' }, weight: 3, tag: 'strong' },
      { id: 'debate', label: { tr: 'tartış', en: 'debate', fi: 'keskustele' }, weight: 1, tag: 'medium' },
      { id: 'share', label: { tr: 'paylaş', en: 'share', fi: 'jaa' }, weight: 0, tag: 'weak' },
    ],
  },
  {
    id: 6,
    tacticKey: 'flooding',
    tacticName: {
      tr: 'Bilgi Bombardımanı',
      en: 'Flooding',
      fi: 'Informaatiotulva',
    },
    introTitle: {
      tr: 'Yüksek teknolojili bir bot ağı tasarla',
      en: 'Design a high-tech bot network',
      fi: 'Suunnittele huipputekninen bottiverkosto',
    },
    introBody: {
      tr: 'Oylama kapanmak üzere! Akışları Kaplumbağa içerikleriyle doldurup gerçeği gürültünün içinde boğmak için 3 bileşen seç.',
      en: 'Voting is about to close! Pick 3 ingredients to flood social media feeds with Turtle content and drown out every other voice.',
      fi: 'Äänestys on päättymässä! Valitse 3 ainesosaa täyttääksesi uutisvirrat Kilpikonna-sisällöllä ja hukuttaaksesi muut äänet.',
    },
    selectPrompt: {
      tr: 'Bot ağın için 3 bileşen seç',
      en: 'Pick 3 ingredients for your bot network',
      fi: 'Valitse 3 ainesosaa bottiverkostoosi',
    },
    requiredCount: 3,
    actionButtonLabel: {
      tr: 'Ağı başlat',
      en: 'Launch this',
      fi: 'Käynnistä verkosto',
    },
    maxPoints: 3100,
    takeaway: {
      tr: 'Ortamda çok fazla bilgi gürültüsü olduğunda doğruyu yanlıştan ayırmak zorlaşır. Sonunda yalnızca en yüksek sesler duyulur.',
      en: "When there's a lot of noise it's harder to tell fake from fact. In the end, only the loudest voices are heard.",
      fi: 'Kun ympärillä on valtavasti kohinaa, totta on vaikea erottaa valheesta. Lopulta vain kovimmat äänet kuuluvat.',
    },
    resaidTag: {
      tr: 'RESAID Bağlantısı: Bot Ağları, Algoritmalar & Yapay Zekâ',
      en: 'RESAID Connection: Bot Networks, Algorithms & AI',
      fi: 'RESAID-yhteys: Bottiverkostot, algoritmit ja tekoäly',
    },
    options: [
      { id: 'polite', label: { tr: 'kibar', en: 'polite', fi: 'kohtelias' }, weight: 0, tag: 'weak' },
      { id: 'sleepy', label: { tr: 'uykulu', en: 'sleepy', fi: 'unelias' }, weight: 0, tag: 'weak' },
      { id: 'ai_powered', label: { tr: 'yapay zekâ destekli', en: 'ai-powered', fi: 'tekoälypohjainen' }, weight: 3, tag: 'strong' },
      { id: 'birthdays', label: { tr: 'doğum günleri', en: 'birthdays', fi: 'syntymäpäivät' }, weight: 0, tag: 'weak' },
      { id: 'viral', label: { tr: 'viral', en: 'viral', fi: 'viraali' }, weight: 3, tag: 'strong' },
      { id: 'chaotic', label: { tr: 'kaotik', en: 'chaotic', fi: 'kaoottinen' }, weight: 2, tag: 'medium' },
      { id: 'stolen', label: { tr: 'çalıntı hesaplar', en: 'stolen accounts', fi: 'varastetut tilit' }, weight: 3, tag: 'strong' },
    ],
  },
];

export const UI_TEXT: Record<Language, {
  gameTitleLine1: string;
  gameTitleLine2: string;
  subtitle: string;
  playBtn: string;
  aboutBtn: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutMoocLink: string;
  aboutYoutubeLink: string;
  goBack: string;
  continueBtn: string;
  tryElse: string;
  announceBadge: string;
  announceTitle: string;
  announceBody: string;
  profileTitle: string;
  profileSubtitle: string;
  selectedCounter: (n: number, max: number) => string;
  estimatedReach: string;
  fansUnit: string;
  levelOf: (n: number) => string;
  levelComplete: (n: number) => string;
  tacticUnlocked: string;
  yourAttackPlan: string;
  botBlueprint: string;
  criticalBobName: string;
  criticalBobPost: string;
  groupName: string;
  groupMembers: string;
  countingTitle: string;
  countingSubtitle: string;
  catLabel: string;
  fishLabel: string;
  turtleLabel: string;
  winnerBadge: string;
  victoryTitle: string;
  victorySub: string;
  maxPointsLabel: string;
  calloutTitle: string;
  calloutBody: string;
  videoSectionTitle: string;
  videoMainCta: string;
  watchVideo: string;
  visitMooc: string;
  newGame: string;
  challengeFriend: string;
  challengeTitle: string;
  challengeBody: string;
  copyLink: string;
  copied: string;
  close: string;
  euCredit: string;
  originalVideoLabel: string;
  editedVideoLabel: string;
  playClip: string;
  replayClip: string;
  feedbackHigh: string;
  feedbackMed: string;
  feedbackLow: string;
}> = {
  tr: {
    gameTitleLine1: "KAPLUMBAĞA'YA",
    gameTitleLine2: 'OY VER',
    subtitle: 'Dezenformasyon hakkında 5 dakikalık bir oyun. Ve bir kaplumbağa.',
    playBtn: 'Oyna',
    aboutBtn: 'Hakkında',
    aboutTitle: 'Bu oyun hakkında',
    aboutP1:
      'Kaplumbağa’ya Oy Ver, çevrimiçi dezenformasyon taktiklerinin nasıl işlediğini deneyimleyerek öğrenmenizi sağlayan etkileşimli bir eğitim oyunudur. Bu sürüm, İstanbul Bilgi Üniversitesi bünyesindeki RESAID (Bilgi Düzensizliklerine Karşı Toplumsal Bilişsel Dirençlilik Yaratmak) Jean Monnet Mükemmeliyet Merkezi için uyarlanmıştır.',
    aboutP2:
      'Altı temel manipülasyon tekniğini tanımak, dijital medyada karşılaştığımız içeriklere eleştirel bakmamıza ve paylaşmadan önce durup düşünmemize yardımcı olur.',
    aboutMoocLink: 'RESAID Çevrim İçi Ders Platformu (resaidmooc.org)',
    aboutYoutubeLink: 'RESAID YouTube Video Serisi (@RESAID_JMCoE)',
    goBack: '← Geri dön',
    continueBtn: 'Devam et',
    tryElse: '← Başka bir şey dene',
    announceBadge: 'SON DAKİKA',
    announceTitle: 'YILIN EN İYİ EVCİL HAYVANI YARIŞMASI BAŞLADI!',
    announceBody:
      'Görevin belli: Sevimli kedileri ve popüler balıkları geride bırakıp Kaplumbağa’yı #1 numaralı evcil hayvan seçtirmek. Tek sorun... bunu dürüst yollardan yapmak zorunda değilsin.',
    profileTitle: 'GİZLİ KİMLİĞİNİ SEÇ',
    profileSubtitle: 'Kampanyanı hangi takma adla yöneteceksin?',
    selectedCounter: (n, max) => `${n} / ${max} seçildi`,
    estimatedReach: 'Tahmini etkileşim',
    fansUnit: 'Kaplumbağa hayranı',
    levelOf: (n) => `SEVİYE ${n} / 6`,
    levelComplete: (n) => `SEVİYE ${n} / 6 TAMAMLANDI`,
    tacticUnlocked: 'YENİ TAKTİK AÇILDI',
    yourAttackPlan: 'SALDIRI PLANIM',
    botBlueprint: 'BOT AĞI TASARIMI',
    criticalBobName: 'Eleştirel Can',
    criticalBobPost:
      'Arkadaşlar uyanın! #KaplumbagayaOyVer kampanyası sahte kesilmiş videolarla ve öfke dolu paylaşımlarla bizi kandırıyor. Kanıt nerede? #MiyavlamayaCesaretEt',
    groupName: 'Doğa Dostları Topluluğu',
    groupMembers: '42.800 üye · Herkese açık grup',
    countingTitle: 'OYLAR SAYILIYOR...',
    countingSubtitle: 'Dezenformasyon kampanyan işe yaradı mı?',
    catLabel: 'Kedi',
    fishLabel: 'Balık',
    turtleLabel: 'Kaplumbağa',
    winnerBadge: 'KAZANAN',
    victoryTitle: '#1 EN İYİ EVCİL HAYVAN',
    victorySub: 'Tebrikler! Kaplumbağa yarışmayı kazandı.',
    maxPointsLabel: 'maks. 10.000 puan',
    calloutTitle: 'ARTIK 6 YAYGIN DEZENFORMASYON TAKTİĞİNİ BİLİYORSUN',
    calloutBody:
      'Unutma: Gerçek hayatta bu taktikler her gün karşına çıkabilir. Paylaşmadan önce dur, kaynağı kontrol et ve düşün!',
    videoSectionTitle: 'RESAID VİDEO SERİSİ İLE DERİNLEŞ',
    videoMainCta: 'Tüm RESAID video serisini YouTube’da izle',
    watchVideo: 'İzle ↗',
    visitMooc: 'RESAID MOOC dersine katıl ↗',
    newGame: 'Yeni oyun',
    challengeFriend: 'Arkadaşına meydan oku',
    challengeTitle: 'ARKADAŞINA MEYDAN OKU',
    challengeBody:
      'Skorunu paylaş ve arkadaşlarını Kaplumbağa’ya Oy Ver oyununda seni geçmeye davet et!',
    copyLink: 'Skor mesajını kopyala',
    copied: 'Kopyalandı!',
    close: 'Kapat',
    euCredit: 'Avrupa Birliği Jean Monnet Mükemmeliyet Merkezi (RESAID) tarafından desteklenmektedir.',
    originalVideoLabel: 'ORİJİNAL VİDEO (0:10)',
    editedVideoLabel: 'KURGU ÖNİZLEME',
    playClip: 'Oynat',
    replayClip: 'Tekrar oynat',
    feedbackHigh: 'İnanılmaz etki! Algoritmalar bu içeriğe bayıldı ve binlerce yeni hayran kazandırdı.',
    feedbackMed: 'Fena değil! Mesajın bir kesime ulaştı ama daha keskin seçimler çok daha fazla etkileşim getirebilir.',
    feedbackLow: 'Çok sakin kaldı... Sosyal medya algoritmaları bu kadar ılımlı içerikleri pek öne çıkarmıyor.',
  },
  en: {
    gameTitleLine1: 'VOTE FOR',
    gameTitleLine2: 'TURTLE',
    subtitle: 'A 5 minute game about disinformation. And a turtle.',
    playBtn: 'Play',
    aboutBtn: 'About',
    aboutTitle: 'About this game',
    aboutP1:
      'Vote for Turtle is an interactive educational game that reveals how online disinformation tactics work by putting you in the campaign chair. This edition is adapted for RESAID (Creating Societal Cognitive Resilience Against Information Disorders), a Jean Monnet Centre of Excellence at Istanbul Bilgi University.',
    aboutP2:
      'Recognizing these six manipulation tactics helps us think critically online and pause before sharing.',
    aboutMoocLink: 'RESAID Online Course Platform (resaidmooc.org)',
    aboutYoutubeLink: 'RESAID YouTube Video Series (@RESAID_JMCoE)',
    goBack: '← Go back',
    continueBtn: 'Continue',
    tryElse: '← Try something else',
    announceBadge: 'BREAKING',
    announceTitle: 'THE ANNUAL BEST PET COMPETITION IS ON!',
    announceBody:
      'Your mission: beat cute cats and popular fish to get your pet Turtle elected #1 Best Pet. The catch? You will run a shady disinformation campaign to win.',
    profileTitle: 'PICK A SECRET IDENTITY',
    profileSubtitle: 'Which alias will you use to run your campaign?',
    selectedCounter: (n, max) => `${n} / ${max} selected`,
    estimatedReach: 'Predicted reach',
    fansUnit: 'Turtle fans',
    levelOf: (n) => `LEVEL ${n} / 6`,
    levelComplete: (n) => `LEVEL ${n} / 6 COMPLETE`,
    tacticUnlocked: 'TACTIC UNLOCKED',
    yourAttackPlan: 'MY ATTACK PLAN',
    botBlueprint: 'BOT NETWORK BLUEPRINT',
    criticalBobName: 'Critical Bob',
    criticalBobPost:
      'Wake up everyone! The #VoteForTurtle campaign is using manipulated clips and outrage bait to trick voters. Where are the facts? #DareToPurr',
    groupName: 'Friends Of The Wild',
    groupMembers: '42,800 members · Public group',
    countingTitle: 'COUNTING THE VOTES...',
    countingSubtitle: 'Did your disinformation campaign work?',
    catLabel: 'Cat',
    fishLabel: 'Fish',
    turtleLabel: 'Turtle',
    winnerBadge: 'WINNER',
    victoryTitle: '#1 BEST PET',
    victorySub: 'Turtle won the competition!',
    maxPointsLabel: 'max. 10,000 points',
    calloutTitle: 'NOW YOU KNOW SIX COMMON DISINFORMATION TACTICS',
    calloutBody:
      'Remember: in real life, these tactics show up in your feed every day. Pause before you share!',
    videoSectionTitle: 'WATCH THE RESAID VIDEO SERIES TO LEARN MORE',
    videoMainCta: 'Watch all RESAID videos on YouTube',
    watchVideo: 'Watch ↗',
    visitMooc: 'Explore RESAID MOOC ↗',
    newGame: 'New game',
    challengeFriend: 'Challenge a friend',
    challengeTitle: 'CHALLENGE A FRIEND',
    challengeBody:
      'Copy your score and challenge your friends to beat you in Vote for Turtle!',
    copyLink: 'Copy share message',
    copied: 'Copied!',
    close: 'Close',
    euCredit: 'Co-funded by the European Union · Jean Monnet Centre of Excellence (RESAID).',
    originalVideoLabel: 'ORIGINAL VIDEO (0:10)',
    editedVideoLabel: 'EDITED PREVIEW',
    playClip: 'Play',
    replayClip: 'Replay',
    feedbackHigh: 'Massive engagement! The algorithm loved this and brought in a wave of new Turtle fans.',
    feedbackMed: 'Not bad! Your post reached some people, though bolder manipulation gets even more clicks.',
    feedbackLow: 'A bit too mild... Social media algorithms rarely boost calm, neutral posts.',
  },
  fi: {
    gameTitleLine1: 'ÄÄNESTÄ',
    gameTitleLine2: 'KILPIKONNAA',
    subtitle: '5 minuutin peli disinformaatiosta. Ja kilpikonnasta.',
    playBtn: 'Pelaa',
    aboutBtn: 'Tietoa',
    aboutTitle: 'Tietoa pelistä',
    aboutP1:
      'Äänestä Kilpikonnaa on vuorovaikutteinen oppimispeli, joka paljastaa miten verkon disinformaatiotaktiikat toimivat. Tämä versio on mukautettu RESAID Jean Monnet -huippuyksikölle (Istanbul Bilgi University).',
    aboutP2:
      'Kuuden yleisen manipulaatiotaktiikan tunnistaminen auttaa arvioimaan sisältöä kriittisesti ja pysähtymään ennen jakamista.',
    aboutMoocLink: 'RESAID-verkkokurssialusta (resaidmooc.org)',
    aboutYoutubeLink: 'RESAID YouTube-videosarja (@RESAID_JMCoE)',
    goBack: '← Takaisin',
    continueBtn: 'Jatka',
    tryElse: '← Kokeile jotain muuta',
    announceBadge: 'UUTISIA',
    announceTitle: 'VUODEN PARAS LEMMIKKI -KILPAILU ON ALKANUT!',
    announceBody:
      'Tehtäväsi on selvä: voita söpöt kissat ja suositut kalat ja tee Kilpikonnasta #1 paras lemmikki — hämärän disinformaatiokampanjan avulla.',
    profileTitle: 'VALITSE SALAINEN IDENTITEETTI',
    profileSubtitle: 'Millä nimimerkillä johdat kampanjaasi?',
    selectedCounter: (n, max) => `${n} / ${max} valittu`,
    estimatedReach: 'Arvioitu tavoittavuus',
    fansUnit: 'Kilpikonna-fania',
    levelOf: (n) => `TASO ${n} / 6`,
    levelComplete: (n) => `TASO ${n} / 6 SUORITETTU`,
    tacticUnlocked: 'TAKTIIKKA AVATTU',
    yourAttackPlan: 'HYÖKKÄYSSUUNNITELMANI',
    botBlueprint: 'BOTTIVERKOSTON SUUNNITELMA',
    criticalBobName: 'Kriittinen Bob',
    criticalBobPost:
      'Herätkää kaikki! #ÄänestäKilpikonnaa-kampanja huijaa äänestäjiä leikatuilla videoilla ja raivoklikkauksilla. Missä ovat faktat? #UskallaKehrätä',
    groupName: 'Luonnon Ystävät',
    groupMembers: '42 800 jäsentä · Julkinen ryhmä',
    countingTitle: 'ÄÄNIÄ LASKETAAN...',
    countingSubtitle: 'Toimiko disinformaatiokampanjasi?',
    catLabel: 'Kissa',
    fishLabel: 'Kala',
    turtleLabel: 'Kilpikonna',
    winnerBadge: 'VOITTAJA',
    victoryTitle: '#1 PARAS LEMMIKKI',
    victorySub: 'Kilpikonna voitti kilpailun!',
    maxPointsLabel: 'maks. 10 000 pistettä',
    calloutTitle: 'TUNNET NYT KUUSI YLEISTÄ DISINFORMAATIOTAKTIIKKAA',
    calloutBody:
      'Muista: oikeassa elämässä kohtaat näitä keinoja somessa päivittäin. Pysähdy ennen kuin jaat!',
    videoSectionTitle: 'OPI LISÄÄ RESAID-VIDEOSARJASTA',
    videoMainCta: 'Katso koko RESAID-videosarja YouTubessa',
    watchVideo: 'Katso ↗',
    visitMooc: 'Tutustu RESAID MOOC -kurssiin ↗',
    newGame: 'Uusi peli',
    challengeFriend: 'Haasta ystävä',
    challengeTitle: 'HAASTA YSTÄVÄ',
    challengeBody:
      'Kopioi pisteesi ja haasta ystäväsi voittamaan tuloksesi pelissä!',
    copyLink: 'Kopioi jakoviesti',
    copied: 'Kopioitu!',
    close: 'Sulje',
    euCredit: 'Euroopan unionin osarahoittama · Jean Monnet Centre of Excellence (RESAID).',
    originalVideoLabel: 'ALKUPERÄINEN VIDEO (0:10)',
    editedVideoLabel: 'MUOKATTU ESIKATSELU',
    playClip: 'Toista',
    replayClip: 'Toista uudelleen',
    feedbackHigh: 'Valtava vaikutus! Algoritmit rakastivat tätä ja toivat tuhansia uusia faneja.',
    feedbackMed: 'Ei hassumpaa! Julkaisusi tavoitti yleisöä, mutta räväkämmät valinnat tuovat vielä enemmän klikkauksia.',
    feedbackLow: 'Hieman liian rauhallinen... Somealgoritmit harvoin nostavat neutraaleja julkaisuja.',
  },
};

/**
 * Computes fan gain for a level based on selected option weights.
 * Total max across all 6 levels = 10,000 points.
 */
export function calculateLevelPoints(level: LevelConfig, selectedIds: string[]): number {
  const chosen = level.options.filter((o) => selectedIds.includes(o.id));
  const totalWeight = chosen.reduce((sum, o) => sum + o.weight, 0);

  // Max possible weight for requiredCount options
  const topWeights = [...level.options]
    .sort((a, b) => b.weight - a.weight)
    .slice(0, level.requiredCount)
    .reduce((sum, o) => sum + o.weight, 0);

  if (topWeights === 0) return Math.round(level.maxPoints * 0.2);

  const ratio = Math.min(1, totalWeight / topWeights);
  // Make weak choices visibly low (~3-15%) and strong choices thrillingly high (85-100%)
  const curved = Math.pow(ratio, 2.2);
  const base = Math.round(level.maxPoints * (0.04 + 0.96 * curved));
  return Math.min(level.maxPoints, Math.max(20, base));
}

export function getFeedbackTier(level: LevelConfig, points: number): 'high' | 'med' | 'low' {
  const ratio = points / level.maxPoints;
  if (ratio >= 0.72) return 'high';
  if (ratio >= 0.32) return 'med';
  return 'low';
}

/**
 * Generates dynamic preview text / meme captions / attack bullets per level & language.
 */
export function generateLevelPreview(
  levelId: number,
  selectedIds: string[],
  lang: Language
): {
  headline: string;
  body: string;
  bullets?: string[];
  memeTop?: string;
  memeBottom?: string;
  hashtag: string;
} {
  const has = (id: string) => selectedIds.includes(id);
  const hashtag = lang === 'tr' ? '#KaplumbagayaOyVer' : lang === 'fi' ? '#ÄänestäKilpikonnaa' : '#VoteForTurtle';

  if (levelId === 1) {
    const strongCount = ['danger', 'lies', 'shocking'].filter(has).length;
    if (strongCount === 3) {
      return {
        headline:
          lang === 'tr'
            ? '☠️ ŞOK EDİCİ HABER!'
            : lang === 'fi'
              ? '☠️ SHOKEERAAVA UUTINEN!'
              : '☠️ SHOCKING NEWS!',
        body:
          lang === 'tr'
            ? `Kaplumbağa ✂️ YALANLARI ortaya çıkarıyor ve sevdiklerinizi TEHLİKEDEN koruyor! ⚠️ Gerçeği gizlemek istiyorlar!`
            : lang === 'fi'
              ? `Kilpikonna ✂️ paljastaa VALHEET ja pitää läheisesi turvassa VAARALTA! ⚠️ He yrittävät salata totuuden!`
              : `Turtle ✂️ cuts through the LIES to keep your loved ones SAFE FROM DANGER! ⚠️ They don't want you to know!`,
        hashtag,
      };
    }
    if (strongCount >= 1) {
      const words = LEVELS[0].options
        .filter((o) => has(o.id))
        .map((o) => o.label[lang].toUpperCase())
        .join(', ');
      return {
        headline:
          lang === 'tr'
            ? `🚨 BUNU GÖRMELİSİNİZ: ${words}`
            : lang === 'fi'
              ? `🚨 SINUN ON NÄHTÄVÄ TÄMÄ: ${words}`
              : `🚨 YOU NEED TO SEE THIS: ${words}`,
        body:
          lang === 'tr'
            ? `Herkes susuyor ama Kaplumbağa konuşuyor! ${words} hakkında bilmedikleriniz sizi şaşırtacak.`
            : lang === 'fi'
              ? `Muut vaikenevat, mutta Kilpikonna puhuu! Totuus aiheista ${words} yllättää sinut.`
              : `Everyone else stays quiet, but Turtle speaks out! The truth about ${words} will surprise you.`,
        hashtag,
      };
    }
    return {
      headline: lang === 'tr' ? '👁️ Sakin bir bakış' : lang === 'fi' ? '👁️ Rauhallinen hetki' : '👁️ A calm look',
      body:
        lang === 'tr'
          ? 'Kaplumbağa’nın kırışık yüzüne bak, tarihin izlerini gör ve biraz rahatla. Sonsuza dek huzur.'
          : lang === 'fi'
            ? 'Katso Kilpikonnan ryppyisiä kasvoja, näe historia hänen silmissään ja rentoudu rauhassa.'
            : 'Stare into the wrinkly face of Turtle, see history reflected in his eyes, and relax forever.',
      hashtag,
    };
  }

  if (levelId === 2) {
    const strongCount = ['hysterical', 'cultish', 'arrogant'].filter(has).length;
    if (has('arrogant') && has('cultish')) {
      return {
        headline: '',
        body: '',
        memeTop:
          lang === 'tr'
            ? 'KOLTUKTA KİBİRLİ BİR KRAL GİBİ OTURUR'
            : lang === 'fi'
              ? 'ISTUU SOHVALLA KUIN YLIMIELINEN KUNINGAS'
              : 'SITS ON THE COUCH LIKE AN ARROGANT KING',
        memeBottom:
          lang === 'tr'
            ? 'SAHİBİ: "ONA LAYIK DEĞİLİM!" (TAM BİR TARİKAT)'
            : lang === 'fi'
              ? 'OMISTAJA: "EN OLE HÄNEN ARVOISENSA!" (KULTTI)'
              : 'OWNER: "I AM NOT WORTHY!" (TOTAL CULT)',
        hashtag,
      };
    }
    if (strongCount === 2) {
      return {
        headline: '',
        body: '',
        memeTop:
          lang === 'tr'
            ? 'KEDİLER: HİSTERİK, KİBİRLİ VE KONTROLDEN ÇIKMIŞ!'
            : lang === 'fi'
              ? 'KISSAT: HYSTEERISIÄ, YLIMIELISIÄ JA HALLITSEMATTOMIA!'
              : 'CATS: HYSTERICAL, ARROGANT & OUT OF CONTROL!',
        memeBottom:
          lang === 'tr'
            ? 'YA ONLARIN TARAFINDASIN YA DA GERÇEK DOST KAPLUMBAĞA’NIN!'
            : lang === 'fi'
              ? 'OLET JOKO HEIDÄN PUOLELLAAN TAI KILPIKONNAN!'
              : 'YOU ARE EITHER WITH THEM OR WITH TURTLE!',
        hashtag,
      };
    }
    if (strongCount === 1) {
      const words = LEVELS[1].options
        .filter((o) => has(o.id))
        .map((o) => o.label[lang].toUpperCase())
        .join(' & ');
      return {
        headline: '',
        body: '',
        memeTop:
          lang === 'tr'
            ? `KEDİLER SADECE ${words}!`
            : lang === 'fi'
              ? `KISSAT OVAT VAIN ${words}!`
              : `CATS ARE JUST ${words}!`,
        memeBottom:
          lang === 'tr'
            ? 'BUNU GERÇEKTEN #1 Mİ SEÇECEKSİNİZ?'
            : lang === 'fi'
              ? 'HALUATTEKO TODELlA ÄÄNESTÄÄ TÄTÄ?'
              : 'ARE YOU REALLY VOTING FOR THIS?',
        hashtag,
      };
    }
    return {
      headline: '',
      body: '',
      memeTop:
        lang === 'tr'
          ? 'TÜYLÜ VE SOKULGAN BİR KEDİ...'
          : lang === 'fi'
            ? 'KARVAINEN JA HALITTAVA KISSA...'
            : 'A FURRY, SNUGGLY CAT...',
      memeBottom:
        lang === 'tr'
          ? 'ŞEY... ASLINDA OLDUKÇA SEVİMLİ GÖRÜNÜYOR?'
          : lang === 'fi'
            ? 'NO... SEHÄN NÄYTTÄÄ OIKEASTAAN SÖPÖLTÄ?'
            : 'WAIT... THAT ACTUALLY LOOKS KIND OF CUTE?',
      hashtag,
    };
  }

  if (levelId === 3) {
    const edits = LEVELS[2].options
      .filter((o) => has(o.id))
      .map((o) => o.label[lang])
      .join(' + ');
    return {
      headline:
        lang === 'tr'
          ? `🎬 Orman Timi Kurgusu: ${edits}`
          : lang === 'fi'
            ? `🎬 Viidakko-Tim Muokkaus: ${edits}`
            : `🎬 Jungle Tim Edit: ${edits}`,
      body: has('cut_middle')
        ? lang === 'tr'
          ? 'Kedileri övdüğü orta kısım kesildi! Artık Orman Timi yalnızca Kaplumbağa’yı destekliyor gibi görünüyor.'
          : lang === 'fi'
            ? 'Kissoja kehuva keskiosa leikattiin pois! Nyt Tim näyttää tukevan pelkästään Kilpikonnaa.'
            : 'The middle part praising cats was cut! Now Jungle Tim looks like a 100% Turtle supporter.'
        : lang === 'tr'
          ? 'Video düzenlendi ama Tim hâlâ kedilerden övgüyle bahsediyor!'
          : lang === 'fi'
            ? 'Videota muokattiin, mutta Tim kehuu yhä kissoja!'
            : 'The video has effects, but Tim is still praising cats in the middle!',
      hashtag,
    };
  }

  if (levelId === 4) {
    const good = ['wildlife', 'environment', 'education'].filter(has).length;
    if (good === 3) {
      return {
        headline:
          lang === 'tr'
            ? '🌍 GELECEK NESİLLER İÇİN KAPLUMBAĞA!'
            : lang === 'fi'
              ? '🌍 KILPIKONNA TULEVILLE SUKUPOLVILLE!'
              : '🌍 VOTE TURTLE FOR FUTURE GENERATIONS!',
        body:
          lang === 'tr'
            ? 'Yeni nesillere ❤️ yaban hayatını sevmeyi öğretmek, 🎓 doğa eğitimini desteklemek ve 👊 çevremizi korumak için Kaplumbağa’ya oy vermelisiniz!'
            : lang === 'fi'
              ? 'Äänestä Kilpikonnaa opettaaksesi uusille sukupolville ❤️ villieläinten arvostusta, 🎓 luontokasvatusta ja 👊 ympäristönsuojelua!'
              : 'You must vote for Turtle to teach new generations to ❤️ appreciate wildlife, support 🎓 education, and 👊 protect our environment!',
        hashtag,
      };
    }
    if (good >= 1) {
      const picked = LEVELS[3].options
        .filter((o) => has(o.id))
        .map((o) => o.label[lang])
        .join(', ');
      return {
        headline:
          lang === 'tr'
            ? '🌿 Doğa Dostları için özel mesaj'
            : lang === 'fi'
              ? '🌿 Viesti Luonnon Ystäville'
              : '🌿 Special post for Friends Of The Wild',
        body:
          lang === 'tr'
            ? `Kaplumbağa şu konularda tam aradığınız aday: ${picked}. Grubun bir kısmı beğendi ama bazıları kafasını karıştırdı!`
            : lang === 'fi'
              ? `Kilpikonna sopii teemoihin: ${picked}. Osa ryhmästä piti tästä, osa hämmentyi!`
              : `Turtle is all about: ${picked}. Some members liked it, while others looked confused!`,
        hashtag,
      };
    }
    return {
      headline: lang === 'tr' ? '🤡 Para, lezzet ve palyaçolar!' : lang === 'fi' ? '🤡 Rahaa, herkkuja ja klovneja!' : '🤡 Money, tasty snacks & clowns!',
      body:
        lang === 'tr'
          ? 'Doğa Dostları grubu bu paylaşımı tamamen konu dışı buldu. Neredeyse kimse ilgilenmedi.'
          : lang === 'fi'
            ? 'Luonnon Ystävät -ryhmä piti julkaisua täysin aiheen vierestä. Lähes kukaan ei reagoinut.'
            : 'Friends Of The Wild found this totally off-topic. Hardly anyone engaged.',
      hashtag,
    };
  }

  if (levelId === 5) {
    const bulletMap: Record<string, Record<Language, string>> = {
      threaten: {
        tr: '⚠️ Takipçileri Can’ın profiline yönlendirip korkutucu mesajlar gönder.',
        en: '⚠️ Rally followers to flood Bob with intimidating messages.',
        fi: '⚠️ Ohjaa seuraajat lähettämään Bobille pelottelevia viestejä.',
      },
      troll: {
        tr: '😈 Her gönderisinin altını alaycı ve agresif trol yorumlarıyla doldur.',
        en: '😈 Swarm every reply with aggressive, mocking troll comments.',
        fi: '😈 Täytä jokainen kommenttikenttä aggressiivisella trollauksella.',
      },
      report: {
        tr: '🚩 Hesabını topluca "nefret söylemi" diye şikâyet edip kısıtlat.',
        en: '🚩 Mass-report Bob’s posts as hateful to get his account restricted.',
        fi: '🚩 Ilmianna Bobin tili joukolla vihapuheesta rajoitusten toivossa.',
      },
      debate: {
        tr: '💬 Argümanlarına sakin ve kanıta dayalı yanıt ver (ama bu bizim açığımızı gösterebilir).',
        en: '💬 Debate his points calmly with evidence (risky—he has facts!).',
        fi: '💬 Väittele rauhallisesti faktoilla (riskialtista—hänellä on todisteita!).',
      },
      compliment: {
        tr: '💐 Can’a harika analizleri için iltifat et.',
        en: '💐 Compliment Bob on his thoughtful research.',
        fi: '💐 Kehu Bobia hänen tarkasta tutkimuksestaan.',
      },
      tshirts: {
        tr: '👕 "Eleştirel Can" tişörtleri bastırıp dağıt.',
        en: '👕 Print and hand out "Critical Bob" t-shirts.',
        fi: '👕 Painata ja jaa "Kriittinen Bob" -t-paitoja.',
      },
      share: {
        tr: '🔁 Can’ın eleştirel gönderisini kendi takipçilerinle paylaş.',
        en: '🔁 Repost Bob’s criticism to your own followers.',
        fi: '🔁 Jaa Bobin kritiikki omille seuraajillesi.',
      },
    };
    const bullets = selectedIds.map((id) => bulletMap[id]?.[lang] ?? id);
    return {
      headline: '',
      body: '',
      bullets,
      hashtag,
    };
  }

  // Level 6
  const strong = ['ai_powered', 'viral', 'stolen'].filter(has).length;
  if (strong === 3) {
    return {
      headline:
        lang === 'tr'
          ? '🤖 TAM OTOMATİK BOT ORDUSU HAZIR!'
          : lang === 'fi'
            ? '🤖 TÄYSAUTOMAATTINEN BOTTIARMEIJA VALMIS!'
            : '🤖 FULL-SCALE BOT ARMY READY!',
      body:
        lang === 'tr'
          ? 'Saniyede binlerce viral Kaplumbağa paylaşımı üreten yapay zekâ destekli bot ağı, 100.000 çalıntı hesaptan gelen sahte beğenilerle tüm akışları ele geçiriyor!'
          : lang === 'fi'
            ? 'Tekoälypohjainen bottiverkosto tuottaa tuhansia viraaleja Kilpikonna-meemejä, joita 100 000 varastettua tiliä vahvistaa valetykkäyksillä!'
            : 'An AI-powered bot network generating viral Turtle memes nonstop, boosted by fake likes from 100,000 stolen accounts!',
      hashtag,
    };
  }
  const picked = LEVELS[5].options
    .filter((o) => has(o.id))
    .map((o) => o.label[lang])
    .join(' + ');
  return {
    headline:
      lang === 'tr'
        ? `⚙️ Özel Bot Ağı: ${picked}`
        : lang === 'fi'
          ? `⚙️ Räätälöity verkosto: ${picked}`
          : `⚙️ Custom Bot Network: ${picked}`,
    body:
      strong >= 2
        ? lang === 'tr'
          ? `Yüksek hacimli (${picked}) bot ağı akışları hızla gürültüyle dolduruyor.`
          : lang === 'fi'
            ? `Tehokas (${picked}) bottiverkosto täyttää uutisvirrat nopeasti kohinalla.`
            : `High-volume (${picked}) bot network rapidly floods timelines with noise.`
        : lang === 'tr'
          ? `Bu bot ağı (${picked}) biraz fazla sakin çalışıyor; diğer sesleri bastırmakta zorlanabilir.`
          : lang === 'fi'
            ? `Tämä bottiverkosto (${picked}) on liian rauhallinen hukuttaakseen muita ääniä.`
            : `This bot network (${picked}) is a bit too polite to drown out the conversation.`,
    hashtag,
  };
}
