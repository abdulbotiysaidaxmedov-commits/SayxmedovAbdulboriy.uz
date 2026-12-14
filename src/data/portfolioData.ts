export type SkillCategory = 'all' | 'programming' | 'hardware' | 'ai';

export interface SkillItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  iconKey: 'tinkercad' | 'vscode' | 'colab' | 'scratch' | 'python' | 'arduino' | 'web';
  isPrimary?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  description: string;
  isEditablePlaceholder?: boolean;
}

export type ProjectCategory = 'all' | 'robotics' | 'ai' | 'circuits';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  tools: string[];
  summary: string;
  details: string;
  highlights: string[];
  imageUrl?: string;
  imageAlt: string;
}

export const PROFILE = {
  fullName: 'Saydakhmedov Abdulboriy',
  shortMark: 'S. Abdulboriy',
  roleUz: "Yosh dasturchi · Robototexnika va AI ishqibozi",
  roleEn: 'Young Developer, Robotics & AI Enthusiast',
  bio: "Dasturiy ta'minot, elektronika va avtomatlashtirilgan tizimlar yaratishga ishtiyoqi baland o'quvchi. Zamonaviy veb-interfeyslar, Python va Google Colab algoritmlari, hamda Tinkercad va Arduino/ESP32 asosidagi aqlli robototexnika loyihalari ustida muntazam izlanadi.",
  location: "O'zbekiston",
  phoneDisplay: '+998 94 178 92 92',
  phoneHref: 'tel:+998941789292',
  telegramHandle: '@abu_07ge',
  telegramUrl: 'https://t.me/abu_07ge',
  instagramHandle: '@saidakhmedov_abdulboriy',
  instagramUrl: 'https://instagram.com/saidakhmedov_abdulboriy',
};

export const HERO_METRICS = [
  {
    value: '04+',
    label: 'Asosiy vosita',
    detail: 'Tinkercad · VS Code · Colab · Scratch',
  },
  {
    value: 'Arduino / ESP32',
    label: 'Mikrokontrollerlar',
    detail: 'Sensorlar va avtonom boshqaruv',
  },
  {
    value: 'Python & AI',
    label: "Ma'lumotlar tahlili",
    detail: 'Algoritmlar va kompyuter ko‘rishi',
  },
  {
    value: 'Veb UI',
    label: 'Prototiplash',
    detail: 'Tezkor va moslashuvchan interfeyslar',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'tinkercad',
    name: 'Tinkercad',
    subtitle: '3D Dizayn va Sxemalar Simulyatsiyasi',
    description:
      "Robot qismlarini 3D formatda loyihalash hamda Arduino elektr sxemalarini virtual muhitda xavfsiz sinovdan o'tkazish.",
    category: 'hardware',
    categoryLabel: 'Elektronika va 3D',
    iconKey: 'tinkercad',
    isPrimary: true,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    subtitle: 'Kod Muharriri va Veb-dasturlash',
    description:
      "HTML, CSS, JavaScript va Python loyihalarini yozish, kengaytmalar bilan ishlash va toza kod tuzilmasini shakllantirish.",
    category: 'programming',
    categoryLabel: 'Dasturlash',
    iconKey: 'vscode',
    isPrimary: true,
  },
  {
    id: 'colab',
    name: 'Google Colab',
    subtitle: "Python va Ma'lumotlar / AI Dasturlash",
    description:
      "Bulutli muhitda Python skriptlari, ma'lumotlarni tahlil qilish va sun'iy intellekt modellarini o'rgatish.",
    category: 'ai',
    categoryLabel: 'AI va Ma’lumotlar',
    iconKey: 'colab',
    isPrimary: true,
  },
  {
    id: 'scratch',
    name: 'Scratch',
    subtitle: "Vizual Dasturlash va O'yin Mantiqi",
    description:
      "Algoritmik fikrlashni rivojlantirish, interaktiv animatsiyalar va ko'p bosqichli o'yin mantiqini qurish.",
    category: 'programming',
    categoryLabel: 'Dasturlash',
    iconKey: 'scratch',
    isPrimary: true,
  },
  {
    id: 'python',
    name: 'Python',
    subtitle: 'Asosiy Dasturlash Tili',
    description:
      "Masalalar yechish, avtomatlashtirish skriptlari yozish va sun'iy intellekt kutubxonalari bilan ishlash.",
    category: 'ai',
    categoryLabel: 'AI va Ma’lumotlar',
    iconKey: 'python',
  },
  {
    id: 'arduino',
    name: 'Arduino & ESP32',
    subtitle: 'Mikrokontrollerlar va IoT',
    description:
      "Ultrasonik va harorat sensorlari, servo motorlar hamda Wi-Fi orqali boshqariladigan aqlli qurilmalar yig'ish.",
    category: 'hardware',
    categoryLabel: 'Elektronika va 3D',
    iconKey: 'arduino',
  },
  {
    id: 'web',
    name: 'Veb-prototiplash',
    subtitle: 'Zamonaviy UI va Moslashuvchan Dizayn',
    description:
      "Foydalanuvchiga qulay, barcha ekran o'lchamlariga mos tushadigan zamonaviy veb-sahifalar yaratish.",
    category: 'programming',
    categoryLabel: 'Dasturlash',
    iconKey: 'web',
  },
];

export const DEFAULT_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Robototexnika va Muhandislik Tanlovi — Sertifikat',
    issuer: "Tashkilotchi nomi (tahrirlash mumkin)",
    date: '2026-yil',
    category: 'Robototexnika · Sertifikat',
    description:
      "Avtonom sensorli robot prototipini loyihalash va himoya qilish yo'nalishida faol ishtirok etganligi uchun berilgan sertifikat namunasi.",
    isEditablePlaceholder: true,
  },
  {
    id: 'ach-2',
    title: "Futbol bo'yicha 3-o'rin — Sovrinli o'rin",
    issuer: 'Maktab / Mahalliy futbol turniri',
    date: '2025-yil',
    category: "Futbol · Sovrinli o'rin",
    description:
      "Jamoaviy o'yinda faol harakat, tezkor qaror qabul qilish va intizom ko'rsatib, faxrli 3-o'rinni egallagani uchun berilgan yutuq.",
    isEditablePlaceholder: true,
  },
  {
    id: 'ach-3',
    title: "3D Modellashtirish va Sxemotexnika Yo'nalishi — Yutuq",
    issuer: "Texnopark / Akademiya (tahrirlash mumkin)",
    date: '2025-yil',
    category: '3D Dizayn · Tanlov',
    description:
      "Tinkercad muhitida murakkab mexanik korpus va elektron boshqaruv sxemasini muvaffaqiyatli simulyatsiya qilgani uchun.",
    isEditablePlaceholder: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-rover',
    title: 'Avtonom To‘siqlardan Qochuvchi Robot',
    category: 'robotics',
    categoryLabel: 'Robototexnika',
    year: '2026',
    tools: ['Arduino Uno', 'ESP32', 'HC-SR04', 'C++'],
    summary:
      "Ultrasonik datchiklar yordamida atrofdagi to'siqlarni real vaqtda aniqlab, mustaqil ravishda yo'nalishini o'zgartiruvchi aqlli platforma.",
    details:
      "Ushbu loyihada old va yon qismdagi masofa datchiklari doimiy o'lchov olib boradi. ESP32 moduli esa Wi-Fi orqali telemetriya ma'lumotlarini uzatish imkonini beradi. Motor drayveri (L298N) PWM signallari bilan tezlikni silliq boshqaradi.",
    highlights: [
      "30 sm masofadan to'siqni avtomatik aniqlash",
      "Ikki mustaqil g'ildirak tezligini PWM orqali sozlash",
      'Kengaytiriladigan modulli shassi tuzilmasi',
    ],
    imageUrl: '/src/assets/images/project_robotics_rover_1797281236335.jpg',
    imageAlt: 'Arduino va ESP32 asosidagi avtonom robototexnika platformasi',
  },
  {
    id: 'proj-arm',
    title: 'Tinkercad 3D Robot Qo‘l Prototipi',
    category: 'circuits',
    categoryLabel: '3D va Sxema',
    year: '2025',
    tools: ['Tinkercad', 'Arduino Nano', 'Servo Motor', '3D Bosma'],
    summary:
      "Tinkercad muhitida qismlari loyihalanib, elektron boshqaruv sxemasi simulyatsiya qilingan 4 o'qli mexanik manipulyator.",
    details:
      "Loyiha ikki bosqichda tayyorlangan: birinchi bosqichda barcha bo'g'imlar aniq o'lchamlar bilan 3D model ko'rinishida chizilgan, ikkinchi bosqichda esa 4 ta servo motor va potensiometrlar yordamida boshqaruv zanjiri virtual simulyatsiyada sinovdan o'tkazilgan.",
    highlights: [
      "To'liq 3D CAD detallash va yig'ish aniqligi",
      'Quvvat taqsimoti va signal shovqinini kamaytirish',
      'Kichik buyumlarni ushlash va ko‘chirish mexanizmi',
    ],
    imageUrl: '/src/assets/images/project_tinkercad_3d_1797281237018.jpg',
    imageAlt: '3D chop etilgan robot qo‘l prototipi va boshqaruv sxemasi',
  },
  {
    id: 'proj-ai-vision',
    title: 'Python & Colab Ob’ektlarni Aniqlash Tizimi',
    category: 'ai',
    categoryLabel: 'Dasturlash va AI',
    year: '2026',
    tools: ['Google Colab', 'Python', 'OpenCV', 'ESP32-CAM'],
    summary:
      "Kamera oqimidan buyumlarni aniqlash va natijalarni grafiklar ko'rinishida tahlil qiluvchi o'quv-tajriba kompyuter ko'rishi loyihasi.",
    details:
      "Google Colab muhitida yozilgan Python skripti ESP32-CAM yoki veb-kameradan olingan kadrlarni qayta ishlab, aniqlangan ob'ektlar soni va ishonchlilik darajasini real vaqt grafiklarida aks ettiradi.",
    highlights: [
      'Google Colab GPU muhitida tezkor tahlil',
      'ESP32-CAM bilan simsiz kadr uzatish sinovi',
      'Natijalarni Matplotlib grafiklarida vizuallashtirish',
    ],
    imageUrl: '/src/assets/images/project_ai_vision_1797281237153.jpg',
    imageAlt: 'Google Colab muhitida Python kompyuter ko‘rishi loyihasi',
  },
  {
    id: 'proj-scratch-logic',
    title: 'Interaktiv Algoritmik O‘yin va Veb-Panel',
    category: 'ai',
    categoryLabel: 'Dasturlash va AI',
    year: '2025',
    tools: ['Scratch', 'VS Code', 'JavaScript', 'HTML/CSS'],
    summary:
      "Scratch muhitida qurilgan murakkab o'yin mantiqini zamonaviy veb-interfeys va VS Code yordamida interaktiv sahifaga aylantirish loyihasi.",
    details:
      "Algoritmik shartlar, sikllar va ballar tizimini vizual bloklardan toza JavaScript kodiga o'tkazish orqali dasturlash asoslarini amaliyotda mustahkamlash uchun ishlab chiqilgan.",
    highlights: [
      'Bosqichma-bosqich murakkablashadigan o‘yin ssenariysi',
      'VS Code orqali modulli veb-struktura',
      'Klaviatura va sensorli boshqaruv moslashuvi',
    ],
    imageAlt: 'Interaktiv algoritmik o‘yin va dasturlash loyihasi',
  },
];
