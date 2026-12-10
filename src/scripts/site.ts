import { gsap } from 'gsap';

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector);
const $$ = <T extends HTMLElement>(selector: string) => Array.from(document.querySelectorAll<T>(selector));
const menuDialog = $('#site-menu') as HTMLDialogElement;
const shopDialog = $('#shop-menu') as HTMLDialogElement;
const bagDialog = $('#bag-dialog') as HTMLDialogElement;
const header = $('.site-header') as HTMLElement;
const menuOpen = $('#menu-open') as HTMLButtonElement;
const shopOpen = $('#shop-open') as HTMLButtonElement;
const menuClose = $('#menu-close') as HTMLButtonElement;
const shopClose = $('#shop-close') as HTMLButtonElement;
const bagOpen = $('#bag-open') as HTMLButtonElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let menuAnimating = false;
let shopAnimating = false;
let pageAnimating = false;
let activeOverlay = '';

function updateHeaderSurface() {
  header.classList.toggle('is-scrolled', window.scrollY > 24);
}
window.addEventListener('scroll', updateHeaderSurface, { passive: true });
updateHeaderSurface();

type WaveShape = { v: number[][]; i: number[][]; o: number[][] };
const transitionShapes: Record<'start' | 'middle' | 'end', WaveShape> = {
  start: {
    v: [[607.922,-354.666],[607.988,-355.072],[331.427,-355.828],[2.41,-355.675],[-329.549,-355.987],[-607.512,-352.929],[-607.922,-354.666]],
    i: [[0,0],[0,0],[117.076,.928],[110.189,-2.612],[163.411,-3.879],[0,0],[0,0]],
    o: [[0,0],[0,0],[-110.218,.737],[-132.072,-.156],[-163.411,3.879],[0,0],[0,0]],
  },
  middle: {
    v: [[607.922,-354.666],[607.827,-25.818],[359.509,113.379],[1.462,-9.062],[-338.553,174.448],[-607.589,110.096],[-607.922,-354.666]],
    i: [[0,0],[0,0],[111.672,-6.574],[162.411,-4.192],[120.536,.604],[0,0],[0,0]],
    o: [[0,0],[0,0],[-157.665,9.281],[-97.959,2.528],[-120.536,-.604],[0,0],[0,0]],
  },
  end: {
    v: [[607.922,-354.666],[607.922,354.666],[323.998,354.159],[1.996,354.666],[-341.378,355.876],[-607.922,354.666],[-607.922,-354.666]],
    i: [[0,0],[0,0],[128.902,.696],[112.914,.695],[138.894,.696],[0,0],[0,0]],
    o: [[0,0],[0,0],[-128.902,-.696],[-112.914,-.696],[-138.894,-.696],[0,0],[0,0]],
  },
};

function pathFor(shape: WaveShape) {
  const { v, i, o } = shape;
  const n = (value: number) => Number(value.toFixed(3));
  let path = `M${n(v[0][0])} ${n(v[0][1])}`;
  v.forEach((point, index) => {
    const next = (index + 1) % v.length;
    path += ` C${n(point[0] + o[index][0])} ${n(point[1] + o[index][1])} ${n(v[next][0] + i[next][0])} ${n(v[next][1] + i[next][1])} ${n(v[next][0])} ${n(v[next][1])}`;
  });
  return `${path} Z`;
}

const transitionD = {
  start: pathFor(transitionShapes.start),
  middle: pathFor(transitionShapes.middle),
  end: pathFor(transitionShapes.end),
};
const transitionDark = $('#transition-dark') as SVGPathElement;
const transitionLight = $('#transition-light') as SVGPathElement;

function prepareCurtain(covered: boolean) {
  gsap.set(transitionDark, { attr: { d: covered ? transitionD.end : transitionD.start }, opacity: 0 });
  gsap.set(transitionLight, { attr: { d: covered ? transitionD.end : transitionD.start }, opacity: covered ? 1 : 0 });
}

function revealCurtain(onComplete?: () => void) {
  prepareCurtain(true);
  if (reducedMotion.matches) { prepareCurtain(false); onComplete?.(); return; }
  gsap.timeline({ onComplete })
    .to(transitionLight, { attr: { d: transitionD.middle }, duration: .367, ease: 'power2.inOut' }, 0)
    .to(transitionLight, { attr: { d: transitionD.start }, duration: .734, ease: 'power2.inOut' }, .367)
    .to(transitionLight, { opacity: 0, duration: .05, ease: 'none' }, 1.101)
    .set(transitionDark, { attr: { d: transitionD.end }, opacity: 0 }, 0)
    .to(transitionDark, { opacity: 1, duration: .034, ease: 'none' }, 0)
    .to(transitionDark, { attr: { d: transitionD.middle }, duration: .2, ease: 'power2.inOut' }, .201)
    .to(transitionDark, { attr: { d: transitionD.start }, duration: .733, ease: 'power2.inOut' }, .401)
    .to(transitionDark, { opacity: 0, duration: .05, ease: 'none' }, 1.251);
}

function coverCurtain(onComplete: () => void) {
  prepareCurtain(false);
  if (reducedMotion.matches) { onComplete(); return; }
  gsap.timeline({ onComplete })
    .to(transitionDark, { opacity: 1, duration: .05, ease: 'none' }, .167)
    .to(transitionDark, { attr: { d: transitionD.middle }, duration: .733, ease: 'power2.inOut' }, .167)
    .to(transitionDark, { attr: { d: transitionD.end }, duration: .367, ease: 'power2.inOut' }, .9)
    .to(transitionDark, { opacity: 0, duration: .034, ease: 'none' }, 1.434)
    .to(transitionLight, { opacity: 1, duration: .05, ease: 'none' }, .333)
    .to(transitionLight, { attr: { d: transitionD.middle }, duration: .734, ease: 'power2.inOut' }, .333)
    .to(transitionLight, { attr: { d: transitionD.end }, duration: .367, ease: 'power2.inOut' }, 1.067);
}

function notifyOverlay(open: boolean, name: string) {
  document.dispatchEvent(new CustomEvent('site:overlay', { detail: { open, name } }));
}

function safeFocus(target: HTMLElement | null) {
  window.setTimeout(() => target?.focus({ preventScroll: true }), 0);
}

function openSiteMenu() {
  if (menuAnimating || menuDialog.open) return;
  menuAnimating = true;
  activeOverlay = 'menu';
  notifyOverlay(true, 'menu');
  menuDialog.showModal();
  header.classList.add('is-menu-open');
  const duration = reducedMotion.matches ? 0.12 : 1.435;
  gsap.set(menuDialog, { clipPath: 'ellipse(155% 155% at 50% 100%)' });
  gsap.set('.menu-grid-lines i', { scaleY: 0 });
  gsap.set('.menu-links > *', { yPercent: -100, opacity: 0 });
  gsap.set('.menu-secondary, .menu-photo-column', { yPercent: 30, opacity: 0 });
  const timeline = gsap.timeline({
    onComplete: () => { menuAnimating = false; safeFocus(menuClose); },
  });
  timeline.fromTo(menuDialog, { clipPath: 'ellipse(0% 3% at 50% 100%)' }, { clipPath: 'ellipse(155% 155% at 50% 100%)', duration, ease: 'power2.inOut' }, 0)
    .to('.menu-grid-lines i', { scaleY: 1, duration: reducedMotion.matches ? 0.12 : 0.8, delay: reducedMotion.matches ? 0 : 1, stagger: 0.06, ease: 'power2.out' }, 0)
    .to('.menu-links > *', { yPercent: 0, opacity: 1, duration: reducedMotion.matches ? 0.12 : 1, stagger: -0.06, ease: 'power3.out' }, duration)
    .to('.menu-secondary', { yPercent: 0, opacity: 1, duration: reducedMotion.matches ? 0.12 : 1, ease: 'power2.out' }, duration + (reducedMotion.matches ? 0 : 0.6))
    .to('.menu-photo-column', { yPercent: 0, opacity: 1, duration: reducedMotion.matches ? 0.12 : 1, ease: 'power2.out' }, duration);
  gsap.to('.hamburger i:first-child', { y: 3, rotation: 45, duration: 0.667, ease: 'power2.inOut' });
  gsap.to('.hamburger i:last-child', { y: -3, rotation: -45, duration: 0.667, ease: 'power2.inOut' });
}

function closeSiteMenu(restoreFocus = true) {
  if (!menuDialog.open || menuAnimating) return;
  menuAnimating = true;
  const duration = reducedMotion.matches ? 0.12 : 1.468;
  const timeline = gsap.timeline({
    onComplete: () => {
      menuDialog.close();
      header.classList.remove('is-menu-open');
      menuAnimating = false;
      activeOverlay = '';
      notifyOverlay(false, 'menu');
      if (restoreFocus) safeFocus(menuOpen);
    },
  });
  timeline.to('.menu-photo-column', { yPercent: -30, opacity: 0, duration: reducedMotion.matches ? 0.12 : 1, ease: 'power2.in' }, 0)
    .to('.menu-grid-lines i', { scaleY: 0, duration: reducedMotion.matches ? 0.12 : 0.4, stagger: 0.04, ease: 'power2.in' }, 0)
    .to('.menu-links, .menu-secondary', { opacity: 0, duration: reducedMotion.matches ? 0.12 : 0.4 }, 0)
    .to(menuDialog, { clipPath: 'ellipse(0% 3% at 50% 100%)', duration, ease: 'power2.inOut' }, 0.12);
  gsap.to('.hamburger i:first-child', { y: 0, rotation: 0, duration: 0.4, ease: 'power2.inOut' });
  gsap.to('.hamburger i:last-child', { y: 0, rotation: 0, duration: 0.4, ease: 'power2.inOut' });
}

function openShopMenu() {
  if (shopAnimating || shopDialog.open) return;
  if (menuDialog.open) {
    closeSiteMenu(false);
    window.setTimeout(openShopMenu, reducedMotion.matches ? 150 : 1650);
    return;
  }
  shopAnimating = true;
  activeOverlay = 'shop';
  notifyOverlay(true, 'shop');
  shopDialog.showModal();
  const first = $('.shop-category') as HTMLButtonElement;
  if (first) setShopCategory(first);
  $('#shop-menu-window')?.classList.remove('is-detail-open');
  $('#shop-back')?.setAttribute('hidden', '');
  gsap.fromTo(shopDialog, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)', duration: reducedMotion.matches ? 0.12 : 0.8, ease: 'power3.out', onComplete: () => {
    shopAnimating = false;
    safeFocus(shopClose);
  } });
}

function closeShopMenu() {
  if (!shopDialog.open || shopAnimating) return;
  shopAnimating = true;
  gsap.to(shopDialog, { clipPath: 'inset(0 100% 0 0)', duration: reducedMotion.matches ? 0.12 : 0.6, ease: 'power2.in', onComplete: () => {
    shopDialog.close();
    shopAnimating = false;
    activeOverlay = '';
    notifyOverlay(false, 'shop');
    safeFocus(shopOpen);
  } });
}

function setShopCategory(button: HTMLButtonElement) {
  const title = button.dataset.shopTitle ?? '';
  const productTitle = button.dataset.shopProductTitle ?? title;
  const slug = button.dataset.shopProduct ?? '';
  const collectionHref = button.dataset.shopHref ?? '/collections';
  const detailTitle = $('#shop-detail-title');
  const detailCopy = $('#shop-detail-copy');
  const productTitleNode = $('#shop-product-title');
  const productLink = $('#shop-detail-product') as HTMLAnchorElement | null;
  const collectionLink = $('#shop-view-collection') as HTMLAnchorElement | null;
  const productImage = $('#shop-detail-product img') as HTMLImageElement | null;
  if (detailTitle) detailTitle.textContent = title;
  if (detailCopy) detailCopy.textContent = button.dataset.shopCopy ?? '';
  if (productTitleNode) productTitleNode.textContent = productTitle;
  if (productLink) productLink.href = `/products/${slug}`;
  if (collectionLink) collectionLink.href = collectionHref;
  if (productImage) { productImage.src = button.dataset.shopProductImage ?? ''; productImage.alt = `${productTitle} product concept`; }
  $$('.shop-category').forEach((item) => item.classList.toggle('is-active', item === button));
  $('#shop-menu-window')?.classList.add('is-detail-open');
  $('#shop-back')?.removeAttribute('hidden');
  gsap.fromTo('#shop-category-detail > *', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: reducedMotion.matches ? 0.12 : 0.6, stagger: 0.06, ease: 'power2.out', overwrite: true });
}

function openBag() {
  if (bagDialog.open) return;
  activeOverlay = 'bag';
  notifyOverlay(true, 'bag');
  bagDialog.showModal();
  gsap.fromTo(bagDialog, { xPercent: 100 }, { xPercent: 0, duration: reducedMotion.matches ? 0.12 : 0.8, ease: 'power3.out' });
  gsap.fromTo('.bag-empty > *', { xPercent: 10, opacity: 0 }, { xPercent: 0, opacity: 1, duration: reducedMotion.matches ? 0.12 : 1, delay: reducedMotion.matches ? 0 : 0.3, stagger: 0.08, ease: 'power2.out' });
}

function closeBag() {
  if (!bagDialog.open) return;
  gsap.to(bagDialog, { xPercent: 100, duration: reducedMotion.matches ? 0.12 : 0.8, ease: 'power2.in', onComplete: () => {
    bagDialog.close();
    activeOverlay = '';
    notifyOverlay(false, 'bag');
    safeFocus(bagOpen);
  } });
}

menuOpen?.addEventListener('click', openSiteMenu);
menuClose?.addEventListener('click', () => closeSiteMenu());
shopOpen?.addEventListener('click', openShopMenu);
$('#menu-shop-open')?.addEventListener('click', openShopMenu);
shopClose?.addEventListener('click', closeShopMenu);
$('#shop-back')?.addEventListener('click', () => {
  $('#shop-menu-window')?.classList.remove('is-detail-open');
  $('#shop-back')?.setAttribute('hidden', '');
});
bagOpen?.addEventListener('click', openBag);
$('#bag-close')?.addEventListener('click', closeBag);
$('#bag-continue')?.addEventListener('click', () => {
  closeBag();
  window.setTimeout(() => document.querySelector('#collection')?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' }), 0);
});

$$<HTMLButtonElement>('.shop-category').forEach((button) => button.addEventListener('click', () => setShopCategory(button)));
menuDialog?.addEventListener('cancel', (event) => { event.preventDefault(); closeSiteMenu(); });
shopDialog?.addEventListener('cancel', (event) => { event.preventDefault(); closeShopMenu(); });
bagDialog?.addEventListener('cancel', (event) => { event.preventDefault(); closeBag(); });
menuDialog?.addEventListener('click', (event) => { if (event.target === menuDialog) closeSiteMenu(); });
shopDialog?.addEventListener('click', (event) => { if (event.target === shopDialog) closeShopMenu(); });
bagDialog?.addEventListener('click', (event) => { if (event.target === bagDialog) closeBag(); });

// M08 route change: wave-shaped cover (1.468s), full-document navigation, then reveal.
function playIncomingTransition() {
  let pending = false;
  try { pending = sessionStorage.getItem('field-notes-transition') === '1'; sessionStorage.removeItem('field-notes-transition'); } catch {}
  if (!pending) {
    delete document.documentElement.dataset.transitioning;
    prepareCurtain(false);
    return;
  }
  document.documentElement.dataset.transitioning = 'true';
  gsap.set('.route-enter-item', { y: 36, opacity: 0, rotation: -0.6 });
  revealCurtain(() => { delete document.documentElement.dataset.transitioning; });
  gsap.to('.route-enter-item', { y: 0, opacity: 1, rotation: 0, duration: reducedMotion.matches ? 0.12 : 1.2, delay: reducedMotion.matches ? 0 : 0.4, stagger: reducedMotion.matches ? 0 : 0.1, ease: 'power1.out' });
}

async function navigateWithTransition(url: URL) {
  if (pageAnimating) return;
  pageAnimating = true;
  try { sessionStorage.setItem('field-notes-transition', '1'); } catch {}
  document.documentElement.dataset.transitioning = 'true';
  coverCurtain(() => window.location.assign(url.href));
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  const anchor = target.closest<HTMLAnchorElement>('a[href]');
  if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.target || anchor.hasAttribute('download')) return;
  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname && url.hash) return;
  if (url.href === window.location.href) return;
  event.preventDefault();
  navigateWithTransition(url);
});

window.addEventListener('popstate', () => {
  // Back and forward navigation use the browser's normal document navigation.
});

playIncomingTransition();

// Keep native <details> semantics while matching the .4s FAQ / product accordion motion.
$$<HTMLDetailsElement>('.faq-list details, .faq-page-list details, .product-detail-panels details').forEach((details) => {
  const summary = details.querySelector('summary');
  const content = details.querySelector<HTMLElement>(':scope > p');
  if (!summary || !content) return;
  summary.setAttribute('aria-expanded', String(details.open));
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    const opening = !details.open;
    summary.setAttribute('aria-expanded', String(opening));
    const duration = reducedMotion.matches ? 0.12 : 0.4;
    if (opening) {
      details.open = true;
      gsap.fromTo(content, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration, ease: 'power3.out', onComplete: () => { content.style.removeProperty('height'); content.style.removeProperty('overflow'); } });
      content.style.overflow = 'hidden';
    } else {
      gsap.to(content, { height: 0, opacity: 0, duration, ease: 'power3.in', onComplete: () => { details.open = false; content.style.removeProperty('height'); content.style.removeProperty('opacity'); content.style.removeProperty('overflow'); } });
      content.style.overflow = 'hidden';
    }
  });
});

const ingredientSlide = $('#ingredient-slide');
if (ingredientSlide) {
  const items = JSON.parse(ingredientSlide.getAttribute('data-items') ?? '[]') as string[];
  let active = 0;
  const changeIngredient = (step: number) => {
    if (items.length < 2) return;
    active = (active + step + items.length) % items.length;
    const name = $('#ingredient-name');
    const count = $('#ingredient-count');
    gsap.to(ingredientSlide, { x: step > 0 ? -24 : 24, opacity: 0, duration: reducedMotion.matches ? 0.12 : 0.3, ease: 'power2.in', onComplete: () => {
      if (name) name.textContent = items[active];
      const number = String(active + 1).padStart(2, '0');
      if (count) count.textContent = `${number} / ${String(items.length).padStart(2, '0')}`;
      gsap.fromTo(ingredientSlide, { x: step > 0 ? 24 : -24, opacity: 0 }, { x: 0, opacity: 1, duration: reducedMotion.matches ? 0.12 : 0.3, ease: 'power2.out' });
    } });
  };
  $('#ingredient-next')?.addEventListener('click', () => changeIngredient(1));
  $('#ingredient-prev')?.addEventListener('click', () => changeIngredient(-1));
}

