export type ServicePreview = "direction" | "webgl" | "motion" | "brand";

export interface Service {
  id: string;
  no: string;
  title: string;
  latin: string;
  summary: string;
  description: string;
  deliverables: string[];
  preview: ServicePreview;
  accent: string;
  params: {
    energy: number;
    noise: number;
    twist: number;
    boxiness: number;
    speed: number;
    scale: number;
    offsetX: number;
    offsetY: number;
  };
}

export const SERVICES: Service[] = [
  {
    id: "direction",
    no: "01",
    title: "Creative Direction",
    latin: "Strategy / Art direction",
    summary:
      "Находим идею, которая держит и айдентику, и сайт, и каждый ролик.",
    description:
      "Собираем исследование, позиционирование и визуальный язык в один документ. Дальше им пользуется вся команда — от иллюстратора до фронтендера.",
    deliverables: ["Исследование и позиционирование", "Арт-дирекшн", "Дизайн-система", "Креативный надзор"],
    preview: "direction",
    accent: "#CCFF00",
    params: { energy: 0.58, noise: 0.34, twist: 0.12, boxiness: 0.3, speed: 0.55, scale: 1.02, offsetX: 0.05, offsetY: -0.02 },
  },
  {
    id: "webgl",
    no: "02",
    title: "WebGL & 3D",
    latin: "Three.js / GLSL / R3F",
    summary:
      "Процедурные сцены, шейдеры и интерактивные объекты, которые живут в браузере без тяжёлых моделей.",
    description:
      "Пишем шейдеры и геометрию под задачу: жидкость, металл, частицы, морфинг. Держим 60 fps на ноутбуках и аккуратно упрощаем сцену на телефонах.",
    deliverables: ["Three.js / React Three Fiber", "Кастомные GLSL-шейдеры", "Процедурная геометрия", "Оптимизация под 60 fps"],
    preview: "webgl",
    accent: "#3B82F6",
    params: { energy: 1, noise: 0.92, twist: 0.72, boxiness: 0.08, speed: 1.25, scale: 1.12, offsetX: 0.12, offsetY: 0.02 },
  },
  {
    id: "motion",
    no: "03",
    title: "Motion Systems",
    latin: "Identity in motion",
    summary:
      "Движение как часть айдентики: от логотипа до интерфейса и титров.",
    description:
      "Проектируем библиотеку паттернов с таймингами и кривыми, чтобы движение оставалось узнаваемым в руках любой команды. Отдаём Lottie, After Effects и готовые CSS-токены.",
    deliverables: ["Motion-гайд", "Логотип в движении", "Библиотека Lottie", "Титры и шаблоны сторис"],
    preview: "motion",
    accent: "#FF6B2C",
    params: { energy: 0.82, noise: 0.6, twist: 1.05, boxiness: 0.38, speed: 1.65, scale: 1.0, offsetX: 0.09, offsetY: -0.03 },
  },
  {
    id: "brand",
    no: "04",
    title: "Brand Identity",
    latin: "Naming / Logo / System",
    summary:
      "Айдентика, которую можно собрать без дизайнера: знак, шрифты, сетка, шаблоны.",
    description:
      "Начинаем с нейминга и вербальной платформы, заканчиваем упаковкой и гайдом на 80 страниц. Проверяем систему на реальных носителях, а не на мокапах.",
    deliverables: ["Нейминг и тон голоса", "Логотип и графика", "Упаковка и носители", "Brand book и шаблоны"],
    preview: "brand",
    accent: "#FFD84D",
    params: { energy: 0.4, noise: 0.2, twist: 0.04, boxiness: 0.74, speed: 0.42, scale: 0.98, offsetX: 0.07, offsetY: 0.0 },
  },
];
