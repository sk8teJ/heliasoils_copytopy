# 08. Предлагаемая архитектура нашего сайта

Весь этот документ — **Р**, а не описание стека оригинала. Предварительное решение для брендовой витрины с каталогом; оплату и CMS надо выбрать отдельно.

## Требования

Статически доступные тексты и ссылки; 2–5 направлений с согласованными данными; точная оркестрация главной; мобильная композиция; открываемые по прямому URL категории и товары; разумная загрузка изображений; клавиатура/reduced motion; отказоустойчивый fallback при недоступном WebGL.

SSR необходим для динамических персональных данных, если они появятся. Для About, FAQ и редактируемого нечасто каталога достаточно статической генерации с обновлением при публикации. Цена/наличие магазина должны проверяться актуальным backend, а не считаться истинными из старого статического JSON.

## Предварительный стек

| Задача | Выбор | Причина |
|---|---|---|
| Страницы и контент | Astro + TypeScript | Статический HTML, отдельный JS для интерактивных зон |
| Стили | CSS custom properties, grid/flex, scoped CSS | Токены и адаптив без дополнительной UI-библиотеки |
| Оркестрация | GSAP, один timeline на смену | Одновременное управление DOM и WebGL uniforms |
| Wave/distortion | Three.js, динамический import | Нужен для близкого воспроизведения исходного shader-эффекта |
| Простая версия волны | SVG path + GSAP | Возможная альтернатива, если WebGL-искажение не требуется |
| Состояние | Небольшой TypeScript controller + events | Для пяти состояний отдельный большой state framework не обязателен |
| Контент первой версии | Валидируемые локальные данные | До выбора редактора/CMS |
| Иконки | Собственные SVG | Lottie не требуется для простого hamburger |
| Сервер корзины/checkout | Адаптер к выбранной commerce-платформе | Нельзя выбирать до стран, валют и оплаты |

Astro позволяет оставить большую часть страницы HTML и загружать JS для отдельных интерактивных частей — это соответствует структуре такой витрины. [Официальная документация islands](https://docs.astro.build/en/concepts/islands/).

GSAP matchMedia/context позволяет разделять анимации по условиям и очищать их при изменении media query. Использовать для desktop/mobile/reduced motion, не держать два конкурирующих набора timeline. [Документация matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/).

Для Three.js отдельно пересчитывать размер drawing buffer и камеру; ресурсы освобождать явно при уничтожении сцены. [Responsive Design](https://threejs.org/manual/pages/responsive.html), [Cleanup](https://threejs.org/manual/pages/cleanup.html).

Версии пакетов зафиксировать lockfile при реализации после проверки совместимости; версии оригинала не использовать как рекомендацию.

## Граница CSS / GSAP / WebGL

CSS: раскладка, размеры, статичные цвета, hover/focus, borders, mask clipping, pill/circle, reduced-motion fallback.

GSAP: заголовок и описание, CTA-слои, согласованные задержки, pause/resume, переходы меню/корзины, scalar uniforms. Не нужен ScrollTrigger для дискретного hero-переключения; добавить только если появится подтверждённое требование scroll-bound сцен.

WebGL: деформирующаяся волна и UV-distortion товара. Товар остаётся плоской текстурой; 3D-модель и React Three Fiber не обязательны. Желательно один renderer с областями/сценами, а не renderer на каждый preview.

## Дерево компонентов

```text
SiteLayout
├── DesignTokens + FontFaces
├── Header
│   ├── MenuButton
│   ├── BrandLogo
│   ├── DesktopNav
│   └── CartButton
├── Main
│   ├── HomePage
│   │   └── DirectionHero
│   │       ├── HeroStaticFallback
│   │       ├── HeroScene (lazy WebGL)
│   │       ├── HeroCopy (semantic DOM)
│   │       ├── HeroCTA
│   │       └── DirectionControls + AutoPlayControl
│   ├── CollectionPage → CollectionIntro + ProductGrid
│   ├── ProductPage → Gallery + ProductInfo + Ingredients + Related
│   └── ContentPage → EditorialBlocks + Accordion
├── SiteFooter
├── MenuDialog
├── CartDialog (если нужен магазин)
└── RouteTransition (опционально, после MVP)
```

Переиспользуемые части: PillLink/Button, IconButton, Breadcrumbs, MediaFrame, ProductCard, SectionHeading, ThemeSurface, AccordionItem, DialogShell. Ссылка карточки и кнопка покупки — соседние интерактивные элементы, не вложенные друг в друга.

## Структура каталогов

```text
src/
  pages/                 # index, collections, products, about, faq
  layouts/SiteLayout.astro
  components/ui/         # кнопки, dialog, media, breadcrumb
  components/hero/       # DOM-части главной
  components/catalog/    # карточки и товар
  content/               # тексты и schema
  data/                  # directions, products, navigation
  styles/                # tokens, typography, layout, utilities
  motion/                # timelines, media conditions, lifecycle
  scenes/hero/           # renderer, shaders, textures, resize, dispose
  controllers/           # hero, dialog, autoplay
  services/commerce/     # интерфейс адаптера, если нужен
  types/
public/
  fonts/
  images/
```

Это схема будущего репозитория, каталоги сейчас не создавались.

## Модель данных

Direction: id, slug, title, shortDescription, accent, surface, heroAsset, collectionHref, accessibleLabel.

Asset: src, width, height, alt, aspectRatio, alpha, focalPoint, responsiveVariants, licenseReference.

Product: id, slug, directionId, name, summary, gallery, ingredients, benefits, volume; price/availability через commerce adapter при необходимости. Контент не должен храниться внутри animation handlers.

```mermaid
flowchart LR
  Content[Контент и товарные данные] --> Validate[Проверка схемы]
  Validate --> HTML[Статические страницы и semantic DOM]
  Validate --> HeroData[Данные направлений]
  HeroData --> Controller[Hero controller]
  Input[Кнопки / клавиатура / auto] --> Controller
  Controller --> Timeline[Один timeline]
  Timeline --> DOM[Текст / CTA / controls]
  Timeline --> Scene[Wave / textures]
  Commerce[Commerce API, если нужен] --> Cart[Cart controller]
  Cart --> CartUI[Корзина и актуальная цена]
```

## Состояния главной

```mermaid
stateDiagram-v2
  [*] --> StaticReady
  StaticReady --> Preparing: разрешён motion и WebGL
  Preparing --> Idle: scene ready
  Preparing --> StaticReady: timeout / context error
  Idle --> Transitioning: select(nextId)
  Transitioning --> Idle: complete
  Idle --> Paused: menu / cart / hidden / user pause
  Transitioning --> Paused: finish or cancel to stable frame
  Paused --> Idle: resume permitted
  Idle --> StaticReady: reduced motion / WebGL lost
  Paused --> StaticReady: reduced motion
```

В состоянии хранить activeId, targetId, transitionId, pendingId, pauseReasons Set, autoElapsed, rendererReady и motionPreference. Пауза должна иметь несколько причин: закрытие меню не снимает пользовательскую паузу и не возобновляет hidden tab.

При быстром выборе хранить только последний pendingId; завершить текущую смену и выполнить отложенную. До завершения новый href и видимый заголовок должны соответствовать одному объявленному activeId. Если нужно сохранить оригинальное обновление href на .4s, блокировать CTA в переходе и сообщать состояние корректно; предпочтительнее атомарный commit данных.

## Lifecycle и доступность

`mount → load/measure → animate → pause/resume → resize → dispose`. У сцены должен быть явный owner, который удаляет RAF, listeners, timers, render targets, textures, geometries и materials. При context loss показать DOM/image fallback, а не пустое поле.

Кнопки next/prev и выбора — настоящие button с aria-label; активный пункт имеет aria-current или aria-pressed по выбранной семантике. Заголовок — один доступный текущий текст; декоративные дубли aria-hidden. Auto имеет pause/play; останавливается при focus/hover, reduced motion и скрытой вкладке. Dialog использует focus trap, Escape и возврат фокуса.

## Загрузка и производительность

Первый текст и poster входят в HTML. WebGL грузить отдельным чанком, не скрывая контент. Приоритет — первое изображение; остальные preload только когда есть бюджет. Резервировать размеры изображений, использовать srcset/sizes, сохранять focal point. Шрифты WOFF2 с swap, preload только критического начертания.

DPR ограничить начальным бюджетом 1.5–2 с проверкой на устройствах. Пересчитывать scene через ResizeObserver, не только при mount. Учитывать viewport address bar на mobile. RAF останавливать вне области и при document.hidden.

## Неопределённые решения

Магазин или витрина; страны и платёжный провайдер; редактор контента; число товаров; языки/кириллица; требования к учётной записи; аналитика; хостинг; допустимая степень WebGL. Если нужен полноценный Shopify-магазин с редактором темы, кастомная Shopify-тема может быть проще headless Astro + commerce. Окончательный выбор делать по этим ответам, визуальный прототип от них почти не зависит.

