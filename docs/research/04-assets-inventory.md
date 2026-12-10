# 04. Ресурсы и задание на собственные изображения

П: реестр ниже собран из DOM, `#webglHome[data-urls]`, исходников JS и PNG IHDR. Это перечень ключевых ресурсов исследованных шаблонов, не полный архив всех товаров магазина. Неизвестные свойства не восстановлены по догадке.

## Hero: пять текстур

Общий каталог URL: `https://heliasoils.com/cdn/shop/t/18/assets/`. Во всех пяти PNG заголовок IHDR подтверждает **512 × 1024, PNG color type 6, RGBA**. Это наличие альфа-канала; распределение прозрачных пикселей отдельно не измерялось. В браузере виден свободный фон вокруг товара.

| ID | Направление | URL | Представление и роль |
|---|---|---|---|
| H1 | Sleep | [img1.png](https://heliasoils.com/cdn/shop/t/18/assets/img1.png?v=75514149863139548241763546286) | Three.js texture → plane; вертикальная смена и shader distortion |
| H2 | Passion | [img2v4.png](https://heliasoils.com/cdn/shop/t/18/assets/img2v4.png?v=90405085604952368621763546286) | То же |
| H3 | Calm | [img3.png](https://heliasoils.com/cdn/shop/t/18/assets/img3.png?v=42398551050164796221763546286) | То же |
| H4 | Energy | [img4.png](https://heliasoils.com/cdn/shop/t/18/assets/img4.png?v=138040237854444171501763546286) | То же |
| H5 | CBD | [img5.png](https://heliasoils.com/cdn/shop/t/18/assets/img5.png?v=70192509567706727231763546286) | То же |

П: это плоские изображения, помещённые в WebGL-сцену. Объёмная бутылка на экране не доказывает наличие 3D-модели. Загрузки glTF/GLB в изученном коде hero не найдено. Фоновая волна — геометрия с шумом в vertex shader, не фоновая фотография и не видео.

П: две ортографические сцены — полноэкранный фон и отдельный canvas для продукта. `object-fit` здесь не применяется: размер задают плоскость, камера и renderer. Отдельных мобильных URL для пяти текстур в `data-urls` нет; используется одна последовательность. Вспомогательные menu-preview `img1.jpg…img7.jpg` — другие ресурсы, не PNG hero.

## Каталог и товар Sleep

| ID | Ресурс и URL | Размер | Формат / прозрачность | Где и как используется |
|---|---|---|---|---|
| C1 | [Sleep_2.jpg](https://heliasoils.com/cdn/shop/products/Sleep_2.jpg?v=1626965205) | 3840 × 3840 | JPG / нет | Карточка Sleep; img и coverWebgl/background в разных блоках |
| C2 | [Cedarwood_1.jpg](https://heliasoils.com/cdn/shop/products/Cedarwood_1.jpg?v=1626965059) | 3016 × 3016 | JPG / нет | Карточка Cedarwood |
| C3 | [Lavender_1.jpg](https://heliasoils.com/cdn/shop/products/Lavender_1.jpg?v=1626965118) | 2048 × 2048 | JPG / нет | Карточка Lavender |
| C4 | [Sleep_Mist-1x1.jpg](https://heliasoils.com/cdn/shop/products/Sleep_Mist-1x1.jpg?v=1626965249) | 2000 × 2000 | JPG / нет | Карточка mist |
| C5 | [sleep-mood.jpg](https://cdn.shopify.com/s/files/1/2955/9332/t/12/assets/15ba00827830--sleep-mood.jpg?1384) | 1800 × 1200 | JPG / нет | Широкое mood-фото коллекции |
| P1 | [hero-sleep.png](https://cdn.shopify.com/s/files/1/2955/9332/t/12/assets/2bb2ef1ff585--hero-sleep.png?1234) | 900 × 774 | PNG / alpha Н | Hero страницы товара, упаковка с растениями; img |
| P2 | [sleep-single-mood.jpg](https://cdn.shopify.com/s/files/1/2955/9332/t/12/assets/42117229db4c--sleep-single-mood.jpg?1238) | 1440 × 1302 | JPG / нет | Mood-блок товара |
| P3 | [lavender.png](https://cdn.shopify.com/s/files/1/2955/9332/t/12/assets/bfe0d1282783--lavender.png?1229) | 1504 × 1120 | PNG / alpha Н | Ingredients slider |
| P4 | [cedarwood.png](https://cdn.shopify.com/s/files/1/2955/9332/t/12/assets/423a8d6e629f--cedarwood.png?1230) | 1504 × 1120 | PNG / alpha Н | Ingredients slider |
| P5 | [vetiver.png](https://cdn.shopify.com/s/files/1/2955/9332/t/12/assets/53b23d064462--vetiver.png?1231) | 1504 × 1120 | PNG / alpha Н | Ingredients slider |
| P6 | [ylang-ylang.png](https://cdn.shopify.com/s/files/1/2955/9332/t/12/assets/0cc88d4f0e33--ylang-ylang.png?1232) | 1504 × 1120 | PNG / alpha Н | Ingredients slider |

Размеры C/P — `naturalWidth/Height`, измеренные в браузере. Для img computed object-fit = fill; это не доказывает растягивание, поскольку пропорции могут удерживаться CSS-размерами. У карточек общего каталога background расположен `50% 50%`; `.cover`/WebGL могут кадрировать исходник. В `setDimTex` текстура подгоняется с сохранением пропорций через repeat и offset, по центру — эквивалент cover для сцены.

## Информационные страницы и меню

| ID | URL | Размер | Использование |
|---|---|---|---|
| I1 | [new-about-3.png](https://cdn.shopify.com/s/files/1/0024/7224/7405/t/2/assets/new-about-3.png?v=13603715114186774216) | 1080 × 810 | Пять повторов coverMenu в DOM; WebGL-колонка меню |
| I2 | [U6A2832-web_600x600.jpg](https://cdn.shopify.com/s/files/1/2955/9332/files/U6A2832-web_600x600.jpg?v=1604811018) | 600 × 443 | About |
| I3 | [Hero-1600x1000_600x600.jpg](https://cdn.shopify.com/s/files/1/2955/9332/files/Hero-1600x1000_600x600.jpg?v=1604371838) | 600 × 375 | About |
| I4 | [U6A2762-1200x1200_600x600.jpg](https://cdn.shopify.com/s/files/1/2955/9332/files/U6A2762-1200x1200_600x600.jpg?v=1604538739) | 600 × 400 | About |
| I5 | [Hand_for_Web_600x600.png](https://cdn.shopify.com/s/files/1/2955/9332/files/Hand_for_Web_600x600.png?v=1604920637) | 600 × 289 | Oil Facts; PNG alpha Н |
| I6 | [Hero Oil Facts](https://cdn.shopify.com/s/files/1/2955/9332/files/Hero-1600x1000_3ae0699f-75dd-40af-bd20-7151e0f3545a_600x600.jpg?v=1604920844) | 600 × 375 | Oil Facts |

У некоторых img информационных страниц src пуст и naturalWidth=0. Это наблюдение DOM; нельзя автоматически считать их успешно загруженными фотографиями. Существование полного адаптивного набора srcset для всех страниц не подтверждено.

## SVG и Lottie

Все следующие пути находятся в `https://heliasoils.com/cdn/shop/t/18/assets/`.

| Ресурс | Intrinsic/композиция | Роль |
|---|---|---|
| [logo_helias.svg](https://heliasoils.com/cdn/shop/t/18/assets/logo_helias.svg) | 212 × 37 | Логотип header |
| [basket.svg](https://heliasoils.com/cdn/shop/t/18/assets/basket.svg) | 20 × 16 | Корзина |
| [empty-cart.svg](https://heliasoils.com/cdn/shop/t/18/assets/empty-cart.svg) | 154 × 154 | Пустое состояние |
| [chevron.svg](https://heliasoils.com/cdn/shop/t/18/assets/chevron.svg) | 15 × 10 | Стрелки, поворот CSS |
| email / instagram / facebook / twitter `.svg` | 18×15 / 16×16 / 8×16 / 15×13 | Социальные иконки |
| [wave.json](https://heliasoils.com/cdn/shop/t/18/assets/wave.json) | 1216 × 760 | Завеса между страницами; 1.468 s |
| [waveMenu.json](https://heliasoils.com/cdn/shop/t/18/assets/waveMenu.json) | 1215 × 760 | Полноэкранное меню; 1.435 s |
| [hamburger.json](https://heliasoils.com/cdn/shop/t/18/assets/hamburger.json) | 52 × 52 | Hamburger ↔ close; .667 s |
| [logo.json](https://heliasoils.com/cdn/shop/t/18/assets/logo.json) | 127 × 81 | Логотип заставки; 4.338 s |
| [menu.json](https://heliasoils.com/cdn/shop/t/18/assets/menu.json) | 1220 × 661 | Фон Shop; .667 s |
| [simple.json](https://heliasoils.com/cdn/shop/t/18/assets/simple.json) | 1216 × 760 | Фон шапки при скролле; 1.101 s при speed=1 |
| [popup.json](https://heliasoils.com/cdn/shop/t/18/assets/popup.json) | 1015 × 543 | Подложка popup в коде; 1.001 s; открытие UI Н |

JSON сохранены локально. Рендерер Lottie — SVG. Длительности рассчитаны `(op-ip)/fr`, а не измерены секундомером. Видео в обследованных DOM не обнаружено; наличие видео на остальных страницах Н.

## Художественное направление — В

Hero: фронтальный или немного повёрнутый товар, бутылка рядом с цилиндрической коробкой, одинаковая высота набора, читаемая этикетка, аккуратный край вырезки. Янтарное стекло и чёрная пипетка дают постоянные опорные цвета, этикетка и тубус меняются по направлению.

Каталог: пастельная студийная поверхность, направленный свет, выраженная тень, стеклянные и ботанические реквизиты. Продукт не всегда по центру: изображение рассчитано на редакционное кадрирование. Mood-фото не заменяет прозрачную hero-вырезку — это два отдельных типа материалов.

## ТЗ для наших материалов — Р

| Набор | Что изготовить | Формат и композиция |
|---|---|---|
| Hero | По одному набору товара на направление; одинаковый ракурс/масштаб | Мастер 1600×3200 RGBA; web-версии под фактическую проекцию, alpha WebP/PNG; отношение 1:2; 10–15% прозрачного запаса вокруг; единая базовая линия |
| Каталог | По 1–2 постановочным фото на товар | Мастер 2400×2400; web AVIF/WebP/JPEG; продукт держать в безопасной центральной зоне, сохранить 15–20% под обрезку |
| Product hero | Товар с ингредиентами или контекстом | Около 1200×1000, фон/alpha согласовать с макетом; отдельная mobile-проверка |
| Mood | 1 широкая сцена на направление | 2400×1600; версии 3:2 и 4:3 при необходимости; фокусная точка в метаданных |
| Ingredients | Единая серия растений/материалов | Около 1600×1200; единый свет и масштаб; alpha только если нужен общий фон |
| About/menu | 3–5 самостоятельных редакционных фото | 4:3; единая обработка; мобильный crop через focal point |
| Иконки | Собственный минимальный набор | SVG, единая толщина линий; понятные accessible labels |

У PNG не должно быть белой каймы при показе на тёмном тестовом фоне. Не запекать wave, текст, кнопку или цвет поверхности в вырезку. Изображения могут быть фотосъёмкой или собственным рендером; интерактивная 3D-модель для этого эффекта не обязательна.

Права: доступность URL не даёт разрешения на использование фотографий, логотипа, шрифтов или анимационных JSON. Для выпуска использовать свои материалы или подтверждённые лицензии. В текущий пакет изображения оригинала не скачивались целиком; для пяти PNG прочитан только заголовок метаданных.

