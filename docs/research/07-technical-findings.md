# 07. Технические выводы

Первичные источники: [main.js](https://heliasoils.com/cdn/shop/t/18/assets/main.js), [vendors.js](https://heliasoils.com/cdn/shop/t/18/assets/vendors.js), [CSS](https://heliasoils.com/cdn/shop/t/18/assets/layout.theme.css), DOM исследованных страниц. Локальные копии и выдержки — в `sources/`.

## Подтверждённый стек оригинала

| Вывод | Доказательство | Уверенность / граница |
|---|---|---|
| Shopify, кастомная storefront-тема | `/cdn/shop/t/18/assets`, shopify-section, Shopify scripts, products/collections routes | Высокая |
| Slate-связанный webpack bundle | `window.shopifySlateJsonp`, секции register/load в layout/template JS | Высокая для build-следов; конкретная версия Slate Н |
| Three.js revision 105 | `t.REVISION="105"` в vendors; `THREE.WebGLRenderer`, Mesh, ShaderMaterial в main | Высокая |
| GSAP/TweenMax | Vendor header, TweenMax/Timeline API в main | Высокая; точная версия GSAP в отчёте не установлена |
| Lottie/bodymovin | Vendor экспорт, `lottie.loadAnimation({renderer:"svg"…})` | Высокая; точная версия Н |
| jQuery 1.11.1 | Script src `ajax.googleapis.com/ajax/libs/jquery/1.11.1/jquery.min.js` | Высокая для подключаемого URL |
| Rivets cart | `rivets-cart.min.js` подключён в DOM | Высокая для подключения; внутреннее устройство Н |
| AJAX-навигация собственного кода | XHR GET, history.pushState, DOMParser, замена main/title/body | Высокая |
| Виртуальный скролл | `global_custom2.default`, options native:false, ease:.075, mouseMultiplier:.4 | Высокая для кода; точное внешнее название библиотеки Н |
| Lethargy | Класс в vendors и вызов check(e) для wheel | Высокая |
| WebGL постобработка | WebGLRenderTarget, RawShaderMaterial, синусное изменение UV | Высокая |
| Аналитика/маркетинг | URL Klaviyo, Facebook pixel, Google tag, Shopify pixels в DOM | Высокая для присутствия, не для успешной доставки событий |
| React/Vue/Next | Положительных доказательств не получено | Н; не заявлять их стеком оригинала |

Шаблоны Shopify и Liquid-подобные имена файлов позволяют предполагать server-rendered theme workflow. Исходные `.liquid`, репозиторий темы, настройки CMS и build pipeline недоступны; внутреннюю архитектуру backend нельзя восстановить из одного browser DOM.

## Организация анимационной системы

`main.js` содержит lifecycle страницы, навигацию, меню/корзину, сцены и интерактив. `vendors.js` поставляет Lottie, GSAP, Three.js и скролл. Отдельные layout/template bundles связаны с секциями Shopify и товарной формой.

Главная использует **две сцены и два renderer**, плюс пять renderer для preview-меню. Фотографии рендерятся на плоскостях с текстурами. Волна — плоскость с vertex noise. Переход товара — изменение положения plane и UV-distortion через offscreen render target. Отдельная полноценная 3D-модель продукта не требуется.

Навигация ждёт четыре условия: выход завершён, AJAX готов, изображения загружены, заставка готова. В коде `chargementImages` счётчик увеличивается на load; явной error-ветки в показанной функции нет. XHR обрабатывает readyState DONE + status 200; пользовательское восстановление при иных ответах не найдено в этом участке.

## Шрифты и ресурсы

CSS `@font-face` с PierSans и Pitch, без font-display. Hero использует набор PNG 512×1024 с alpha. У каталожных фотографий встречаются полные JPG до 3840×3840. Не доказано, что во всех случаях используются оптимизированные responsive derivatives; несколько observed URL указывали прямо на большой оригинал.

Изображения preload читаются из data-url и создаются через Image; текстуры грузятся TextureLoader. Для первых hero-состояний есть callbacks готовности. Важный риск: gate должен обрабатывать отказ сети, иначе контент может ждать бесконечно.

## Риски — выводы по коду, без численных performance-оценок

| Риск | Почему вероятен | Что проверять в новой версии |
|---|---|---|
| Большая GPU-нагрузка | Несколько WebGL-контекстов, antialias, полный DPR, offscreen buffer | Число контекстов, DPR cap, размеры target, fps на слабом телефоне |
| Лишняя передача и texture memory | Большие JPG и preload нескольких ресурсов | Network, decoded size, memory, adaptive image widths |
| Задержка первого полезного экрана | Обязательный флаг 5s плюс image gate и Lottie | Показывать static fallback сразу, измерить LCP |
| Resize-рассинхронизация | Размеры renderer при init; видимый stale canvas при resize | Fresh load/resize/orientation отдельно |
| Зависимость контента от JS/WebGL | Скрытые entrance-элементы, canvas-фото | No-JS/failed-WebGL fallback |
| Ошибка ресурса блокирует переход | Image load gate без видимой error-ветки | Offline/404/timeout и повторная попытка |
| Утечки ресурсов | Ручные RAF/контексты; несколько lifecycle-веток | Счётчики после 20 переходов, dispose всех targets/materials/textures |
| Недоступное управление | div/img controls без tabindex/role, hover-content | Keyboard-only, screen reader, semantic buttons |
| Непрерывное движение | Auto и wave без найденной reduced-motion ветки | Pause, reduced motion, visibilitychange |

Lighthouse, Web Vitals, CPU-throttling, memory profile и реальные устройства не измерялись. Чисел «сайт тяжёлый на X MB» или «60fps» по этим данным утверждать нельзя. Размер сохранённого JS на диске не равен сетевому transfer size после сжатия.

## Что не переносить буквально — Р

Не копировать старые vendor-файлы, UA-based mobile detection, синтетические клики для маршрутизации, глобальные переменные анимации и намеренную длинную заставку. Сохранить результат движения, но реализовать через модульный lifecycle, современные API, progressive enhancement, одну систему состояния и прозрачные error-ветки.

Не подключать маркетинговые интеграции оригинала: для нашего проекта их необходимость ещё не определена. Не переносить его формы, product IDs, ключи публичных интеграций и checkout-маршруты.

