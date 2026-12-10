import * as THREE from 'three';
import { gsap } from 'gsap';

type Blend = { id: string; title: string; ingredient: string; copy: string; accent: string; surface: string; wave: [number, number, number]; href: string };

const blends: Blend[] = [
  { id: 'sleep', title: 'Sleep', ingredient: 'LAVENDER · 30 ML', copy: 'A little lavender, a slower evening, and room to let the day go.', accent: '#df6d9e', surface: '#ffe8e9', wave: [0.996, 0.89, 0.898], href: '#blend-sleep' },
  { id: 'passion', title: 'Passion', ingredient: 'ROSE · 30 ML', copy: 'A familiar floral note, made for a moment that is all your own.', accent: '#eb0312', surface: '#ffc8cd', wave: [0.996, 0.78, 0.804], href: '#blend-passion' },
  { id: 'calm', title: 'Calm', ingredient: 'CEDAR · 30 ML', copy: 'Grounded cedar and a small invitation to take things at your pace.', accent: '#aa8a14', surface: '#d9d9a2', wave: [0.851, 0.847, 0.647], href: '#blend-calm' },
  { id: 'energy', title: 'Energy', ingredient: 'CITRUS · 30 ML', copy: 'Bright citrus notes for a fresh start and a change of scene.', accent: '#28cde3', surface: '#e0fbff', wave: [0.882, 0.984, 1], href: '#blend-energy' },
  { id: 'cbd', title: 'CBD', ingredient: 'HEMP · 30 ML', copy: 'A plant-led blend with a clean, simple place in your daily ritual.', accent: '#413dd5', surface: '#dafce0', wave: [0.855, 0.988, 0.878], href: '#blend-cbd' },
];

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const $$ = <T extends HTMLElement>(selector: string) => Array.from(document.querySelectorAll<T>(selector));
const root = document.documentElement;
const hero = $('.hero');
const siteHeader = $('.site-header');
const titleA = $('#hero-title');
const titleB = $('#hero-title-next');
const descriptionA = $('#hero-description');
const descriptionB = $('#hero-description-next');
const kicker = $('#hero-kicker');
const cta = $('#hero-cta') as HTMLAnchorElement;
const meta = $('#hero-meta');
const productIndex = $('#product-index');
const indicators = $$('.direction-link');
const menuDialog = $('#site-menu') as HTMLDialogElement;
const bagDialog = $('#bag-dialog') as HTMLDialogElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pauseReasons = new Set<string>();

let current = 0;
let animating = false;
let activeTitle = titleA;
let nextTitle = titleB;
let activeDescription = descriptionA;
let nextDescription = descriptionB;
let activeProduct = $('#product-a') as HTMLImageElement;
let nextProduct = $('#product-b') as HTMLImageElement;
let autoplayTimer: number | undefined;
let lastWheelAt = 0;
let touchStartX = 0;

function colorToRgb(hex: string): [number, number, number] {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function setTheme(blend: Blend) {
  root.style.setProperty('--accent', blend.accent);
  root.style.setProperty('--surface', blend.surface);
}

function updateAccessibleState(index: number) {
  indicators.forEach((button, item) => {
    const active = item === index;
    button.classList.toggle('is-current', active);
    button.setAttribute('aria-pressed', String(active));
  });
  meta.textContent = `${String(index + 1).padStart(2, '0')} — 05`;
  productIndex.textContent = `${String(index + 1).padStart(2, '0')} / 05`;
}

function pauseAutoplay(reason: string) {
  pauseReasons.add(reason);
  if (autoplayTimer !== undefined) window.clearInterval(autoplayTimer);
  autoplayTimer = undefined;
}

function resumeAutoplay(reason: string) {
  pauseReasons.delete(reason);
  if (pauseReasons.size || reducedMotion.matches || autoplayTimer !== undefined) return;
  autoplayTimer = window.setInterval(() => transitionTo((current + 1) % blends.length, 1), 6000);
}

function resetAutoplay() {
  if (autoplayTimer !== undefined) window.clearInterval(autoplayTimer);
  autoplayTimer = undefined;
  if (!pauseReasons.size && !reducedMotion.matches) {
    autoplayTimer = window.setInterval(() => transitionTo((current + 1) % blends.length, 1), 6000);
  }
}

function swapLayers() {
  [activeTitle, nextTitle] = [nextTitle, activeTitle];
  [activeDescription, nextDescription] = [nextDescription, activeDescription];
  [activeProduct, nextProduct] = [nextProduct, activeProduct];
  activeTitle.classList.add('is-active');
  activeTitle.removeAttribute('aria-hidden');
  nextTitle.classList.remove('is-active');
  nextTitle.setAttribute('aria-hidden', 'true');
  activeDescription.classList.add('is-active');
  activeDescription.removeAttribute('aria-hidden');
  nextDescription.classList.remove('is-active');
  nextDescription.setAttribute('aria-hidden', 'true');
  activeProduct.classList.add('is-active');
  nextProduct.classList.remove('is-active');
}

function applyBlend(index: number) {
  const blend = blends[index];
  current = index;
  activeTitle.textContent = blend.title;
  activeDescription.textContent = blend.copy;
  kicker.textContent = `${blend.title.toUpperCase()} / BOTANICAL BLEND`;
  cta.href = blend.href;
  activeProduct.src = `/bottle-${blend.id}.svg`;
  setTheme(blend);
  updateAccessibleState(index);
}

function transitionTo(index: number, direction: 1 | -1) {
  if (index === current || animating) return;
  const blend = blends[index];
  if (reducedMotion.matches) {
    applyBlend(index);
    wave.setColor(blend.wave);
    resetAutoplay();
    return;
  }

  animating = true;
  hero.classList.add('is-transitioning');
  nextTitle.textContent = blend.title;
  nextDescription.textContent = blend.copy;
  nextTitle.setAttribute('aria-hidden', 'true');
  nextDescription.setAttribute('aria-hidden', 'true');
  nextProduct.src = `/bottle-${blend.id}.svg`;
  gsap.set(nextTitle, { yPercent: direction * 100, opacity: 1, visibility: 'visible' });
  gsap.set(nextDescription, { yPercent: direction * 20, opacity: 0, visibility: 'visible' });
  gsap.set(nextProduct, { yPercent: direction * -100, opacity: 1, visibility: 'visible' });
  gsap.set(activeTitle, { yPercent: 0 });
  gsap.set(activeDescription, { yPercent: 0, opacity: 1 });
  gsap.set(activeProduct, { yPercent: 0, opacity: 1 });

  const currentAccent = colorToRgb(blends[current].accent);
  const accent = { r: currentAccent[0], g: currentAccent[1], b: currentAccent[2] };
  const waveColor = { r: blends[current].wave[0], g: blends[current].wave[1], b: blends[current].wave[2] };
  const targetAccent = colorToRgb(blend.accent);
  const targetSurface = colorToRgb(blend.surface);
  const surfaceColor = { r: colorToRgb(blends[current].surface)[0], g: colorToRgb(blends[current].surface)[1], b: colorToRgb(blends[current].surface)[2] };
  const outgoingIndicator = indicators[current];
  const incomingIndicator = indicators[index];
  const tl = gsap.timeline({
    defaults: { overwrite: 'auto' },
    onComplete: () => {
      current = index;
      swapLayers();
      gsap.set(indicators, { clearProps: 'opacity,transform' });
      gsap.set([activeTitle, activeDescription, activeProduct], { clearProps: 'transform,opacity,visibility' });
      gsap.set([nextTitle, nextDescription, nextProduct], { clearProps: 'transform,opacity,visibility' });
      animating = false;
      hero.classList.remove('is-transitioning');
    },
  });

  // M03: title and product 1.2s; old copy .4s, incoming copy .8s; CTA and indicator 1.2s.
  tl.to(activeTitle, { yPercent: -direction * 100, duration: 1.2, ease: 'power3.out' }, 0)
    .to(nextTitle, { yPercent: 0, duration: 1.2, ease: 'power3.out' }, 0)
    .to(activeDescription, { yPercent: -direction * 20, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0)
    .to(nextDescription, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.4)
    .to(activeProduct, { yPercent: direction * 100, duration: 1.2, ease: 'power3.out' }, 0)
    .to(nextProduct, { yPercent: 0, duration: 1.2, ease: 'power3.out' }, 0)
    .to(accent, { r: targetAccent[0], g: targetAccent[1], b: targetAccent[2], duration: 1.2, ease: 'power3.out', onUpdate: () => root.style.setProperty('--accent', `rgb(${accent.r},${accent.g},${accent.b})`) }, 0)
    .to(waveColor, { r: blend.wave[0], g: blend.wave[1], b: blend.wave[2], duration: 1, ease: 'power2.out', onUpdate: () => wave.setColor([waveColor.r, waveColor.g, waveColor.b]) }, 0)
    .to(wave.uniforms.uSpeed, { value: 4, duration: 0.5, ease: 'power2.inOut' }, 0)
    .to(wave.uniforms.uSpeed, { value: 1, duration: 0.5, ease: 'power2.inOut' }, 0.5)
    .to(wave.uniforms.uFrequency, { value: 2, duration: 0.5, ease: 'power2.inOut' }, 0)
    .to(wave.uniforms.uFrequency, { value: 1, duration: 0.5, ease: 'power2.inOut' }, 0.5)
    .to(wave.uniforms.uAmplitude, { value: 0.18, duration: 0.5, ease: 'power2.inOut' }, 0)
    .to(wave.uniforms.uAmplitude, { value: 0.1, duration: 0.5, ease: 'power2.inOut' }, 0.5)
    .fromTo('#product-displace', { attr: { scale: 0 } }, { attr: { scale: 18 }, duration: 0.6, ease: 'power2.in' }, 0)
    .to('#product-displace', { attr: { scale: 0 }, duration: 0.6, ease: 'power2.out' }, 0.6)
    .to('#hero-cta .pill-fill', { yPercent: 0, duration: 1.2, ease: 'power4.out' }, 0)
    .to('#hero-cta .pill-fill', { yPercent: 101, duration: 0.01 }, 1.2)
    .to(outgoingIndicator, { opacity: 0.3, scale: 0.5, duration: 1.2, ease: 'power3.out' }, 0)
    .fromTo(incomingIndicator, { opacity: 0.3, scale: 0.5 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }, 0)
    .call(() => {
      // The visible copy and its destination change together at the .4s copy hand-off.
      cta.href = blend.href;
      kicker.textContent = `${blend.title.toUpperCase()} / BOTANICAL BLEND`;
      nextTitle.removeAttribute('aria-hidden');
      nextDescription.removeAttribute('aria-hidden');
      indicators.forEach((button, item) => {
        const active = item === index;
        button.classList.toggle('is-current', active);
        button.setAttribute('aria-pressed', String(active));
      });
      meta.textContent = `${String(index + 1).padStart(2, '0')} — 05`;
      productIndex.textContent = `${String(index + 1).padStart(2, '0')} / 05`;
    }, [], 0.4)
    .to(surfaceColor, { r: targetSurface[0], g: targetSurface[1], b: targetSurface[2], duration: 1, ease: 'power2.out', onUpdate: () => root.style.setProperty('--surface', `rgb(${surfaceColor.r},${surfaceColor.g},${surfaceColor.b})`) }, 0);
}

// Three.js wave plane: a lightweight shader surface behind the semantic HTML.
const canvas = $('#wave-canvas') as HTMLCanvasElement;
const waveScene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 5);
camera.position.z = 1;
let renderer: THREE.WebGLRenderer | null = null;
try {
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0xffffff, 0);
} catch {
  $('.webgl-backdrop').classList.add('is-unavailable');
}
const waveUniforms = {
  uTime: { value: 0 },
  uSpeed: { value: 1 },
  uFrequency: { value: 1 },
  uAmplitude: { value: 0.1 },
  uColor: { value: new THREE.Color().setRGB(...blends[0].wave) },
};
const waveMaterial = new THREE.ShaderMaterial({
  uniforms: waveUniforms,
  transparent: true,
  depthWrite: false,
  vertexShader: `
    uniform float uTime;
    uniform float uSpeed;
    uniform float uFrequency;
    uniform float uAmplitude;
    varying vec2 vUv;
    varying float vWave;
    void main() {
      vUv = uv;
      float wave = sin(position.x * 2.8 * uFrequency + uTime * uSpeed) * uAmplitude;
      wave += sin(position.x * 5.2 * uFrequency - uTime * uSpeed * 0.65) * uAmplitude * 0.28;
      vWave = wave;
      vec3 p = position;
      p.y += wave * smoothstep(-1.0, 1.0, position.x);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    varying vec2 vUv;
    varying float vWave;
    void main() {
      float edge = 0.48 + vWave * 0.55 + sin(vUv.x * 9.0) * 0.018;
      float alpha = 1.0 - smoothstep(edge - 0.008, edge + 0.008, vUv.y);
      gl_FragColor = vec4(uColor, alpha * 0.88);
    }
  `,
});
const waveGeometry = new THREE.PlaneGeometry(2, 2, 120, 48);
const waveMesh = new THREE.Mesh(waveGeometry, waveMaterial);
waveScene.add(waveMesh);
let raf = 0;
let lastFrame = 0;
const wave = {
  uniforms: waveUniforms,
  setColor(rgb: [number, number, number]) {
    waveUniforms.uColor.value.setRGB(rgb[0], rgb[1], rgb[2]);
    if (reducedMotion.matches) renderer?.render(waveScene, camera);
  },
};

function resizeWave() {
  renderer?.setSize(window.innerWidth, window.innerHeight, false);
  waveMesh.scale.x = window.innerWidth / window.innerHeight;
  renderer?.render(waveScene, camera);
}

function drawWave(time: number) {
  if (!renderer || reducedMotion.matches || document.hidden) { raf = 0; return; }
  raf = requestAnimationFrame(drawWave);
  if (time - lastFrame < 28) return;
  const delta = Math.min((time - (lastFrame || time)) / 1000, 0.05);
  lastFrame = time;
  waveUniforms.uTime.value += delta * 0.25;
  renderer.render(waveScene, camera);
}

function startWave() {
  resizeWave();
  if (renderer && !reducedMotion.matches && !document.hidden && !raf) raf = requestAnimationFrame(drawWave);
}

function stopWave() {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

startWave();
window.addEventListener('resize', resizeWave, { passive: true });
const waveObserver = new ResizeObserver(resizeWave);
waveObserver.observe($('.webgl-backdrop'));
canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault();
  stopWave();
  $('.webgl-backdrop').classList.add('is-unavailable');
});
canvas.addEventListener('webglcontextrestored', () => {
  $('.webgl-backdrop').classList.remove('is-unavailable');
  startWave();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { pauseAutoplay('hidden'); stopWave(); }
  else { resumeAutoplay('hidden'); startWave(); }
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) { pauseAutoplay('reduced-motion'); stopWave(); }
  else { resumeAutoplay('reduced-motion'); startWave(); }
});

// M02 entrance: semantic content remains visible before animation; no blocking loader.
if (!reducedMotion.matches) {
  gsap.from('.hero-copy > *', { y: 22, opacity: 0, duration: 1.5, stagger: 0.08, ease: 'power2.out', delay: 0.08 });
  gsap.from('.product-stage', { yPercent: -10, opacity: 0, duration: 1.2, ease: 'power4.inOut', delay: 0.08 });
  gsap.from('.direction-link', { opacity: 0, y: 8, duration: 0.7, stagger: 0.08, delay: 0.35, ease: 'power2.out' });
  gsap.from('.mobile-arrows', { opacity: 0, duration: 1, delay: 0.25, ease: 'power2.inOut' });
}

indicators.forEach((button) => button.addEventListener('click', () => {
  const destination = Number(button.dataset.direction);
  const step = destination === current ? 1 : (destination > current ? 1 : -1);
  transitionTo(destination, step as 1 | -1);
  resetAutoplay();
}));
$('#next').addEventListener('click', () => { transitionTo((current + 1) % blends.length, 1); resetAutoplay(); });
$('#previous').addEventListener('click', () => { transitionTo((current - 1 + blends.length) % blends.length, -1); resetAutoplay(); });

$('#autoplay-toggle').addEventListener('click', (event) => {
  const button = event.currentTarget as HTMLButtonElement;
  const paused = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(paused));
  button.setAttribute('aria-label', paused ? 'Play automatic slides' : 'Pause automatic slides');
  $('.autoplay-label').textContent = paused ? 'PLAY' : 'PAUSE';
  $('.play-icon').textContent = paused ? '▶' : 'Ⅱ';
  if (paused) pauseAutoplay('user'); else resumeAutoplay('user');
});

hero.addEventListener('pointerenter', () => pauseAutoplay('hover'));
hero.addEventListener('pointerleave', () => resumeAutoplay('hover'));
hero.addEventListener('focusin', () => pauseAutoplay('focus'));
hero.addEventListener('focusout', (event) => {
  if (!hero.contains(event.relatedTarget as Node | null)) resumeAutoplay('focus');
});
hero.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') { transitionTo((current + 1) % blends.length, 1); resetAutoplay(); }
  if (event.key === 'ArrowLeft') { transitionTo((current - 1 + blends.length) % blends.length, -1); resetAutoplay(); }
});
hero.addEventListener('wheel', (event) => {
  if (reducedMotion.matches || Math.abs(event.deltaY) < 52 || Date.now() - lastWheelAt < 1250) return;
  event.preventDefault();
  lastWheelAt = Date.now();
  const direction = event.deltaY > 0 ? 1 : -1;
  transitionTo((current + direction + blends.length) % blends.length, direction);
  resetAutoplay();
}, { passive: false });
hero.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0]?.clientX ?? 0; }, { passive: true });
hero.addEventListener('touchend', (event) => {
  const delta = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
  if (Math.abs(delta) < 48) return;
  const direction = delta < 0 ? 1 : -1;
  transitionTo((current + direction + blends.length) % blends.length, direction);
  resetAutoplay();
}, { passive: true });

// M05 fullscreen menu: the mask resolves first, then line and link reveals.
const menuOpen = $('#menu-open');
const menuClose = $('#menu-close');
const menuLinks = $$('.menu-links a');
const menuTimeline = gsap.timeline({ paused: true });
menuTimeline.fromTo('.menu-links a', { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, stagger: -0.06, ease: 'power4.out' }, 1.435)
  .fromTo('.menu-side', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'power2.out' }, 2.035);

function openMenu() {
  pauseAutoplay('menu');
  siteHeader.classList.add('is-menu-open');
  menuDialog.showModal();
  gsap.set('.menu-grid-lines i', { scaleY: 0 });
  gsap.to('.hamburger i:first-child', { y: 3, rotation: 45, duration: 0.667, ease: 'power2.inOut' });
  gsap.to('.hamburger i:last-child', { y: -3, rotation: -45, duration: 0.667, ease: 'power2.inOut' });
  gsap.to('.menu-grid-lines i', { scaleY: 1, duration: 0.8, delay: 1, stagger: 0.06, ease: 'power2.out' });
  gsap.fromTo(menuDialog, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.435, ease: 'power2.inOut' });
  menuTimeline.restart();
  menuClose.focus();
}
function closeMenu() {
  menuTimeline.pause(0);
  gsap.to('.menu-grid-lines i', { scaleY: 0, duration: 0.4, ease: 'power2.in' });
  gsap.to('.hamburger i:first-child', { y: 0, rotation: 0, duration: 0.4, ease: 'power2.inOut' });
  gsap.to('.hamburger i:last-child', { y: 0, rotation: 0, duration: 0.4, ease: 'power2.inOut' });
  gsap.to(menuDialog, { clipPath: 'inset(0 0 100% 0)', duration: 0.4, ease: 'power2.in', onComplete: () => {
    if (menuDialog.open) menuDialog.close();
    siteHeader.classList.remove('is-menu-open');
    menuOpen.focus();
    gsap.set(menuDialog, { clearProps: 'clipPath' });
    resumeAutoplay('menu');
  } });
}
menuOpen.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);
menuDialog.addEventListener('cancel', (event) => { event.preventDefault(); closeMenu(); });
menuDialog.addEventListener('click', (event) => { if (event.target === menuDialog) closeMenu(); });
menuLinks.forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  const target = link.getAttribute('href');
  closeMenu();
  window.setTimeout(() => target && document.querySelector(target)?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' }), 420);
}));

const bagOpen = $('#bag-open');
$('#bag-close').addEventListener('click', () => bagDialog.close());
$('#bag-continue').addEventListener('click', () => {
  bagDialog.close();
  window.setTimeout(() => $('#collection').scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' }), 0);
});
bagOpen.addEventListener('click', () => { pauseAutoplay('bag'); bagDialog.showModal(); });
bagDialog.addEventListener('click', (event) => { if (event.target === bagDialog) bagDialog.close(); });
bagDialog.addEventListener('close', () => { bagOpen.focus(); resumeAutoplay('bag'); });

window.addEventListener('pagehide', () => {
  stopWave();
  if (autoplayTimer !== undefined) window.clearInterval(autoplayTimer);
  waveObserver.disconnect();
  renderer?.dispose();
  waveGeometry.dispose();
  waveMaterial.dispose();
});

if (reducedMotion.matches) pauseReasons.add('reduced-motion');
resumeAutoplay('initial');

