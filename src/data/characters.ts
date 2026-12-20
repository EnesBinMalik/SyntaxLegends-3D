import pyroImage from '../assets/images/pyro_ai_concept_1797622071104.jpg';
import rustImage from '../assets/images/rust_titan_concept_1797622070992.jpg';
import v8Image from '../assets/images/v8_spectre_concept_1797622072916.jpg';
import flutterImage from '../assets/images/flutter_valkyrie_concept_1797622072079.jpg';
import cPrimeImage from '../assets/images/c_prime_concept_1797622072676.jpg';

export type CharacterId =
  | 'pyro-ai'
  | 'rust-titan'
  | 'v8-spectre'
  | 'flutter-valkyrie'
  | 'c-prime';

export interface AbilitySpec {
  slot: string;
  keyBind: string;
  name: string;
  summary: string;
  tacticalNote: string;
  isUltimate?: boolean;
}

export interface RoleProfile {
  saldiri: number;
  savunma: number;
  hiz: number;
  kontrol: number;
  destek: number;
}

export interface CharacterSpec {
  id: CharacterId;
  index: string;
  codename: string;
  epithet: string;
  shortTech: string;
  technology: string;
  creator: string;
  universe: string;
  roleTitle: string;
  roleSubtitle: string;
  archetype: string;
  rangeLabel: string;
  signatureGear: string;
  gearSubtitle: string;
  image: string;
  accent: string;
  accentSecondary: string;
  accentSoft: string;
  accentBorder: string;
  silhouette: string;
  armor: string;
  headVisor: string;
  weaponDescription: string;
  renderStandards: string;
  burstLabel: string;
  abilities: AbilitySpec[];
  profile: RoleProfile;
  paletteLabels: { name: string; hex: string }[];
}

export const UNIVERSE_INFO = {
  title: 'Syntax Legends 3D',
  creator: 'Enes Öztürk',
  subtitle: 'Enes Öztürk Orijinal Oyun Evreni',
  description:
    'Modern yazılım mimarilerinin en güçlü ilkelerini — dinamik yapay zeka ağlarını, kırılmaz bellek güvenliğini, asenkron hızı, 120 FPS akışkanlığını ve donanım düzeyindeki saf gücü — Unreal Engine 5 / PBR standartlarında beş özgün savaşçıya dönüştüren karakter kodeksi.',
};

export const CHARACTERS: CharacterSpec[] = [
  {
    id: 'pyro-ai',
    index: '01',
    codename: 'PYRO-AI',
    epithet: 'The Neural Architect',
    shortTech: 'Python',
    technology: 'Python & Yapay Sinir Ağları',
    creator: 'Enes Öztürk',
    universe: 'Syntax Legends 3D',
    roleTitle: 'Menzilli Alan Kontrolü & Yapay Zeka Stratejisti',
    roleSubtitle: 'Python Mimarisi — Yapay Zeka & Veri Büyücüsü',
    archetype: 'Kontrol',
    rangeLabel: 'Uzun Menzil',
    signatureGear: 'Tensor Core',
    gearSubtitle: 'Sinir Ağı Küresi & İkiz Siber-Pitonlar',
    image: pyroImage,
    accent: '#EAB308',
    accentSecondary: '#2563EB',
    accentSoft: 'rgba(234, 179, 8, 0.14)',
    accentBorder: 'rgba(234, 179, 8, 0.35)',
    silhouette:
      'İnce, çevik, fütüristik bir siber-simyacı (Cyber-Alchemist) formunda 3D tam boy karakter tasarımı.',
    armor:
      'Mat derin kobalt mavisi ve altın sarısı (Python ikonik mavi-sarı renk armonisi) karbon-fiber panellerden oluşan aerodinamik zırh. Omuzlarında birbirine dolanmış iki mekanik piton (Twin Cyber-Pythons) formunda omuzluklar yer alır; uçları plazma enerji projeksiyonu yayar.',
    headVisor:
      'Yüzünü tamamen kapatan pürüzsüz, yansıtıcı koyu cam vizör üzerinde dinamik olarak akan altın sarısı matris ve tensör dalga formları görünür.',
    weaponDescription:
      'Sağ elinde havada süzülen, iç içe geçmiş dönen geometrik halkalardan oluşan "Tensor Core" (Sinir Ağı Küresi) taşır.',
    renderStandards:
      'Unreal Engine 5 / PBR (Physically Based Rendering) kalitesinde materyaller, yüksek kontrastlı kobalt karbon-fiber dokular, altın sarısı metalik yansımalar ve koyu cam vizör kırılmaları.',
    burstLabel: 'Singularity Girdabı',
    abilities: [
      {
        slot: 'Pasif Yetenek',
        keyBind: 'P',
        name: 'Dynamic Typing',
        summary:
          'Savaş alanındaki düşman zırh tipine göre saldırı frekansını otomatik uyarlayarak kritik isabet şansını artırır.',
        tacticalNote: 'Zırh adaptasyonu · Otomatik kritik frekans',
      },
      {
        slot: 'Yetenek 1',
        keyBind: 'Q',
        name: 'Serpent Bind',
        summary:
          'Omuzlarındaki siber-pitonları enerji zinciri olarak fırlatır, hedefi 2.5 saniye kilitler ve hareket hızını sıfırlar.',
        tacticalNote: '2.5 sn kilitleme · Sıfır hareket hızı',
      },
      {
        slot: 'Yetenek 2',
        keyBind: 'E',
        name: 'Tensor Matrix',
        summary:
          'Belirlenen alana 3D sinir ağı ızgarası kurar; alandan geçen düşmanların savunmasını kırar ve yavaşlatır.',
        tacticalNote: 'Alan zayıflatma · Savunma kırma',
      },
      {
        slot: 'Ulti Yeteneği',
        keyBind: 'R',
        name: 'Deep Learning Singularity',
        summary:
          'Gökyüzünden devasa bir veri girdabı indirerek geniş bir alandaki tüm düşmanları merkeze çeker ve yüksek enerji patlaması yaratır.',
        tacticalNote: 'Kütle çekim girdabı · Yüksek alan hasarı',
        isUltimate: true,
      },
    ],
    profile: { saldiri: 74, savunma: 52, hiz: 72, kontrol: 98, destek: 80 },
    paletteLabels: [
      { name: 'Derin Kobalt', hex: '#1E3A8A' },
      { name: 'Python Altın', hex: '#EAB308' },
      { name: 'Karbon Mat', hex: '#111827' },
    ],
  },
  {
    id: 'rust-titan',
    index: '02',
    codename: 'RUST-TITAN',
    epithet: 'The Memory Guardian',
    shortTech: 'Rust',
    technology: 'Rust (Memory Safety & Zero-Cost Abstractions)',
    creator: 'Enes Öztürk',
    universe: 'Syntax Legends 3D',
    roleTitle: 'Ön Cephe Tankı & Hasar Engelleyici',
    roleSubtitle: 'Rust Mimarisi — Kırılmaz Bellek Muhafızı',
    archetype: 'Tank',
    rangeLabel: 'Yakın Cephe',
    signatureGear: 'Borrow Checker Aegis',
    gearSubtitle: 'Altıgen Kalkan & Zero-Cost War Hammer',
    image: rustImage,
    accent: '#E06D32',
    accentSecondary: '#F59E0B',
    accentSoft: 'rgba(224, 109, 50, 0.14)',
    accentBorder: 'rgba(224, 109, 50, 0.35)',
    silhouette:
      'Devasa, ağır zırhlı, sarsılmaz bir siber-şövalye / juggernaut formunda 3D tam boy karakter tasarımı.',
    armor:
      'Yanık turuncu, bakır ve koyu titanyum alaşımlı, dişli çark (gear) detaylarıyla güçlendirilmiş çok katmanlı ağır plaka zırh. Göğüs çekirdeğinde yüksek basınçlı plazma reaktörü parlar.',
    headVisor:
      'Endüstriyel dişli çark formunda taç yapısına sahip ağır miğfer; miğferin ortasında tek parça yatay turuncu lazer vizör.',
    weaponDescription:
      'Sol koluna entegre edilmiş, açıldığında altıgen enerji duvarına dönüşen devasa "Borrow Checker Aegis" (Kırılmaz Kalkan); sağ elinde yüksek darbe gücüne sahip "Zero-Cost War Hammer" (Plazma Balyozu).',
    renderStandards:
      'PBR metalik aşınma ve ısı efektleri, keskin mekanik eklemler, 8K doku çözünürlüğü, sinematik sıcak kenar aydınlatması.',
    burstLabel: 'Şok Dalgası Darbesi',
    abilities: [
      {
        slot: 'Pasif Yetenek',
        keyBind: 'P',
        name: 'Memory Safety',
        summary:
          'Kritik hasar aldığında sistem çökmesini (ölümü) 1 defalığına engeller ve anında %30 geçici enerji kalkanı üretir.',
        tacticalNote: 'Ölüm önleme · %30 geçici kalkan',
      },
      {
        slot: 'Yetenek 1',
        keyBind: 'Q',
        name: 'Ownership Lock',
        summary:
          'Kalkanını yere vurarak önündeki mermileri ve enerji saldırılarını soğurur, soğurduğu hasarı kendi saldırı gücüne ekler.',
        tacticalNote: 'Hasar soğurma · Güç dönüşümü',
      },
      {
        slot: 'Yetenek 2',
        keyBind: 'E',
        name: 'Thread Safe Barrier',
        summary:
          'Takım arkadaşlarının etrafına 4 saniye boyunca sersemletme ve geri itme etkilerini tamamen engelleyen zırhlı kubbe kurar.',
        tacticalNote: '4 sn kubbe · Kitle kontrol bağışıklığı',
      },
      {
        slot: 'Ulti Yeteneği',
        keyBind: 'R',
        name: 'Fearless Concurrency',
        summary:
          'Balyozuyla zemine devasa bir şok dalgası indirir, önündeki tüm düşman hatlarını havaya savurur ve zırhlarını parçalar.',
        tacticalNote: 'Havaya savurma · Zırh parçalama',
        isUltimate: true,
      },
    ],
    profile: { saldiri: 68, savunma: 99, hiz: 44, kontrol: 86, destek: 82 },
    paletteLabels: [
      { name: 'Yanık Bakır', hex: '#D9622B' },
      { name: 'Plazma Kehribar', hex: '#F59E0B' },
      { name: 'Koyu Titanyum', hex: '#2B2D32' },
    ],
  },
  {
    id: 'v8-spectre',
    index: '03',
    codename: 'V8-SPECTRE',
    epithet: 'The Async Phantom',
    shortTech: 'JavaScript',
    technology: 'JavaScript (V8 Engine & Event Loop)',
    creator: 'Enes Öztürk',
    universe: 'Syntax Legends 3D',
    roleTitle: 'Yüksek Hızlı Suikastçı & Ani Hasar',
    roleSubtitle: 'JavaScript Mimarisi — Asenkron Hız Suikastçısı',
    archetype: 'Suikastçı',
    rangeLabel: 'Yakın / Blink',
    signatureGear: 'Dual Callback Blades',
    gearSubtitle: 'Çift Plazma Bıçağı & 8 V8 Piston İtici',
    image: v8Image,
    accent: '#F7DF1E',
    accentSecondary: '#38BDF8',
    accentSoft: 'rgba(247, 223, 30, 0.14)',
    accentBorder: 'rgba(247, 223, 30, 0.35)',
    silhouette:
      'Son derece çevik, hafif, yüksek hıza odaklanmış siber-ninja / gölge koşucusu formunda 3D tam boy karakter tasarımı.',
    armor:
      'Siyah karbon dokuma kumaş üzerine parlak neon sarısı (JS Yellow) ve elektrik mavisi enerji hatları işlenmiş hafif eksoskeleton zırh. Sırtında V8 motor pistonlarını andıran 8 adet mikro itici kanatçık bulunur.',
    headVisor:
      'Yarım maskeli siber-kapüşon, parlak sarı optik göz lensleri ve hareket ettikçe arkasında dijital hologram izleri (afterimage) bırakan enerji atkısı.',
    weaponDescription:
      'İki elinde ters tuttuğu, yüksek frekansla titreşen neon sarısı çift plazma bıçağı ("Dual Callback Blades").',
    renderStandards:
      'Hareket bulanıklığı (motion blur) izleri, parlak neon ışık yansımaları, yüksek poligonlu anatomik detaylar.',
    burstLabel: 'Overclocked V8 İvmesi',
    abilities: [
      {
        slot: 'Pasif Yetenek',
        keyBind: 'P',
        name: 'Non-Blocking I/O',
        summary:
          'Hiçbir yavaşlatma veya hız kesme etkisinden etkilenmez; hareket ettikçe saldırı hızı kademeli olarak artar.',
        tacticalNote: 'Yavaşlama bağışıklığı · Kademeli hız',
      },
      {
        slot: 'Yetenek 1',
        keyBind: 'Q',
        name: 'Async Dash',
        summary:
          'Işık hızında ileri atılarak yolundaki düşmanların içinden geçer ve arkasında bir "Promise Klonu" bırakır; 1 saniye sonra klon patlayarak ek hasar verir.',
        tacticalNote: 'Atılma · 1 sn gecikmeli klon patlaması',
      },
      {
        slot: 'Yetenek 2',
        keyBind: 'E',
        name: 'Event Loop',
        summary:
          'Kendi etrafında yüksek hızda dönerek mermileri saptırır ve yakındaki tüm düşmanlara ardışık kesikler atar.',
        tacticalNote: 'Mermi saptırma · Ardışık kesik',
      },
      {
        slot: 'Ulti Yeteneği',
        keyBind: 'R',
        name: 'Overclocked V8',
        summary:
          '6 saniye boyunca zaman algısını hızlandırır, her saldırıda hedefler arasında ışınlanarak (blink) durdurulamaz bir kombo zinciri başlatır.',
        tacticalNote: '6 sn blink zinciri · Ani patlama hasarı',
        isUltimate: true,
      },
    ],
    profile: { saldiri: 94, savunma: 46, hiz: 100, kontrol: 54, destek: 40 },
    paletteLabels: [
      { name: 'JS Sarısı', hex: '#F7DF1E' },
      { name: 'Elektrik Mavisi', hex: '#38BDF8' },
      { name: 'Karbon Siyahı', hex: '#0F1115' },
    ],
  },
  {
    id: 'flutter-valkyrie',
    index: '04',
    codename: 'FLUTTER-VALKYRIE',
    epithet: 'The Cross-Realm Weaver',
    shortTech: 'Dart & Flutter',
    technology: 'Dart & Flutter (60/120 FPS Skia/Impeller Render Engine)',
    creator: 'Enes Öztürk',
    universe: 'Syntax Legends 3D',
    roleTitle: 'Hibrit Destek / Hava Hakimiyeti',
    roleSubtitle: 'Dart & Flutter Mimarisi — Çok Boyutlu Işık Savaşçısı',
    archetype: 'Destek / Hava',
    rangeLabel: 'Orta / Hava',
    signatureGear: 'Impeller Lance',
    gearSubtitle: 'Işık Mızrağı & 6 Parçalı Widget Wings',
    image: flutterImage,
    accent: '#22D3EE',
    accentSecondary: '#0284C7',
    accentSoft: 'rgba(34, 211, 238, 0.14)',
    accentBorder: 'rgba(34, 211, 238, 0.35)',
    silhouette:
      'Havada süzülen, estetik, geometrik kanatlara sahip fütüristik bir gökyüzü savaşçısı (Sky-Weaver) formunda 3D tam boy karakter tasarımı.',
    armor:
      'Buz beyazı, camgöbeği (Cyan) ve derin gök mavisi (Flutter Blue) tonlarında pürüzsüz seramik-kompozit zırh. Sırtında katmanlı, yarı saydam holografik prizmalardan oluşan 6 parçalı geometrik enerji kanatları ("Widget Wings") yer alır.',
    headVisor:
      'Zarif metalik taç çerçeveli açık/yarı-saydam mavi enerji vizörü, başının arkasında dönen ince ışık halesi.',
    weaponDescription:
      'Gökyüzünden lazer ışınları yönlendirebilen, ucunda dönen mavi bir kristal prizma bulunan "Impeller Lance" (Işık Mızrağı).',
    renderStandards:
      'Yarı saydam cam ve kristal kırılma (refraction) efektleri, pürüzsüz seramik yüzeyler, parlak camgöbeği atmosferik yansımalar.',
    burstLabel: '120 Mızrak Yakınsaması',
    abilities: [
      {
        slot: 'Pasif Yetenek',
        keyBind: 'P',
        name: '120 FPS Fluidity',
        summary:
          'Havada süzülme yeteneğine sahiptir ve yere inişlerde hasar almaz; yetenek bekleme süreleri %20 daha hızlı dolar.',
        tacticalNote: 'Hava süzülüşü · %20 hızlı bekleme',
      },
      {
        slot: 'Yetenek 1',
        keyBind: 'Q',
        name: 'Hot Reload',
        summary:
          'Kendisinin veya seçtiği bir müttefikin konumunu ve can değerini 2 saniye önceki güvenli haline geri sarar (anında yenileme).',
        tacticalNote: '2 sn zaman geri sarım · Anında yenileme',
      },
      {
        slot: 'Yetenek 2',
        keyBind: 'E',
        name: 'Widget Tree',
        summary:
          'Havaya 3 adet otonom enerji kristali yerleştirir; bu kristaller hem yakındaki dostları iyileştirir hem de yaklaşan düşmanlara lazer ateşler.',
        tacticalNote: '3 otonom kristal · İyileştirme & lazer',
      },
      {
        slot: 'Ulti Yeteneği',
        keyBind: 'R',
        name: 'Cross-Platform Convergence',
        summary:
          'Kanatlarını tamamen açarak gökyüzüne yükselir ve geniş bir alana 120 adet yüksek hızlı ışık mızrağı yağdırır.',
        tacticalNote: '120 ışık mızrağı · Hava bombardımanı',
        isUltimate: true,
      },
    ],
    profile: { saldiri: 72, savunma: 64, hiz: 88, kontrol: 68, destek: 98 },
    paletteLabels: [
      { name: 'Impeller Cyan', hex: '#22D3EE' },
      { name: 'Flutter Mavisi', hex: '#0284C7' },
      { name: 'Buz Seramik', hex: '#E0F2FE' },
    ],
  },
  {
    id: 'c-prime',
    index: '05',
    codename: 'C-PRIME',
    epithet: 'The Bare-Metal Sovereign',
    shortTech: 'C / C++',
    technology: 'C / C++ (Low-Level Hardware Control & Pointers)',
    creator: 'Enes Öztürk',
    universe: 'Syntax Legends 3D',
    roleTitle: 'Saf Hasar Taşıyıcı & Zırh Delici Nişancı',
    roleSubtitle: 'C / C++ Mimarisi — Saf Çekirdek ve Donanım Komutanı',
    archetype: 'Nişancı / DPS',
    rangeLabel: 'Çok Uzun Menzil',
    signatureGear: 'Pointer Railgun',
    gearSubtitle: 'Elektromanyetik Mızrak & Raw Memory Core',
    image: cPrimeImage,
    accent: '#60A5FA',
    accentSecondary: '#CBD5E1',
    accentSoft: 'rgba(96, 165, 250, 0.14)',
    accentBorder: 'rgba(96, 165, 250, 0.35)',
    silhouette:
      'Kaslı, otoriter, doğrudan donanım çekirdeğiyle bütünleşmiş antik-fütüristik bir siber-general formunda 3D tam boy karakter tasarımı.',
    armor:
      'Saf gümüş, çelik grisi ve elektrik laciverti (C++ Blue) tonlarında, üzerinde gerçek silikon işlemci (CPU) devre yolları ve altın mikro-pinler görünen açık çekirdekli zırh.',
    headVisor:
      'Keskin hatlı gümüşi miğfer; miğferin alın kısmında parlayan altıgen çekirdek sembolü ve derin mavi optik gözler.',
    weaponDescription:
      'Sağ kolundan uzanan, doğrudan hedefe kilitlenen yüksek enerjili lazer mızrağı ("Pointer Railgun") ve belinde taşıdığı "Raw Memory Core" enerji bataryası.',
    renderStandards:
      'Mikroskobik silikon devre ve altın pin detayları, gerçekçi fırçalanmış metal yansımaları ve sinematik dramatik aydınlatma.',
    burstLabel: 'Kernel Panic EMP',
    abilities: [
      {
        slot: 'Pasif Yetenek',
        keyBind: 'P',
        name: 'Direct Hardware Access',
        summary:
          'Tüm saldırıları düşman kalkanlarını ve enerji bariyerlerini %40 oranında yok sayarak doğrudan ana cana (Bare-Metal) hasar verir.',
        tacticalNote: '%40 kalkan delme · Doğrudan can hasarı',
      },
      {
        slot: 'Yetenek 1',
        keyBind: 'Q',
        name: 'Pointer Strike',
        summary:
          'Hedeflediği düşmana görünmez bir enerji işareti (Pointer) bırakır; sonraki 3 atışı engellerin arkasından bile doğrudan o hedefe kilitlenir.',
        tacticalNote: '3 kilitli atış · Engel delici takip',
      },
      {
        slot: 'Yetenek 2',
        keyBind: 'E',
        name: 'Manual Allocation',
        summary:
          'Kendi enerji rezervinden bir miktar feda ederek silahını aşırı yükler; 5 saniye boyunca atış hızını ve mermi patlama gücünü iki katına çıkarır.',
        tacticalNote: '5 sn 2× atış hızı · Aşırı yükleme',
      },
      {
        slot: 'Ulti Yeteneği',
        keyBind: 'R',
        name: 'Kernel Panic',
        summary:
          'Savaş alanının merkezine yüksek enerjili bir EMP / Çekirdek Aşırı Yükleme bombası ateşler; tüm düşman yeteneklerini susturur (Silence) ve devasa alan hasarı verir.',
        tacticalNote: 'Yetenek susturma · EMP alan patlaması',
        isUltimate: true,
      },
    ],
    profile: { saldiri: 100, savunma: 68, hiz: 62, kontrol: 76, destek: 48 },
    paletteLabels: [
      { name: 'Saf Gümüş', hex: '#CBD5E1' },
      { name: 'C++ Lacivert', hex: '#2563EB' },
      { name: 'Mikro-Pin Altın', hex: '#D4A543' },
    ],
  },
];
