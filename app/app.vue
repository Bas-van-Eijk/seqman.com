<script setup lang="ts">
const route = useRoute()
const router = useRouter()

const showClose = computed(() => ['eula', 'privacy', 'documentation', 'features', 'screens', 'faq', 'kit-builder'].some(p => route.path === `/${p}`))
const isFullWidth = computed(() => route.path === '/kit-builder')
const isFullscreen = ref(false)

watch(() => route.path, () => { isFullscreen.value = false })

function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
}

function close() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

const dividerBar = ref<HTMLElement | null>(null)
const isStuck = ref(false)

const trailCount = 4
const trailEls = ref<HTMLElement[]>([])
const glowVisible = ref(false)

let mouseX = 0
let mouseY = 0
let rafId = 0

const trails = Array.from({ length: trailCount }, () => ({ x: 0, y: 0 }))
const easings = [0.06, 0.035, 0.02, 0.012]

function onMouseMove(e: MouseEvent) {
  mouseX = e.clientX
  mouseY = e.clientY

  const target = e.target as HTMLElement
  glowVisible.value = !!(target.closest('a') || target.closest('.header') || target.closest('.coming-soon') || target.closest('.landing'))
}

function animate() {
  for (let i = 0; i < trailCount; i++) {
    const target = i === 0 ? { x: mouseX, y: mouseY } : trails[i - 1]
    trails[i].x += (target.x - trails[i].x) * easings[i]
    trails[i].y += (target.y - trails[i].y) * easings[i]

    const el = trailEls.value[i]
    if (el) {
      el.style.left = `${trails[i].x}px`
      el.style.top = `${trails[i].y}px`
    }
  }

  rafId = requestAnimationFrame(animate)
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  document.addEventListener('mousemove', onMouseMove)
  rafId = requestAnimationFrame(animate)

  if (dividerBar.value) {
    observer = new IntersectionObserver(
      ([e]) => { isStuck.value = e.intersectionRatio < 1 },
      { threshold: [1], rootMargin: '-1px 0px 0px 0px' },
    )
    observer.observe(dividerBar.value)
  }
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onMouseMove)
  cancelAnimationFrame(rafId)
  observer?.disconnect()
})
</script>

<template>
  <div class="bg-gradients">
    <div class="bg-blob bg-blob-1" />
    <div class="bg-blob bg-blob-2" />
    <div class="bg-blob bg-blob-3" />
    <div class="bg-blob bg-blob-4" />
    <div class="bg-blob bg-blob-5" />
  </div>

  <div class="page" :class="{ 'page--full-width': isFullWidth, 'page--fullscreen': isFullscreen }">
    <div
      v-for="i in trailCount"
      :key="i"
      :ref="(el: any) => { if (el) trailEls[i - 1] = el }"
      class="glow"
      :class="[`trail-${i}`, { visible: glowVisible }]"
    />

    <svg class="noise" width="0" height="0">
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
    </svg>
    <div class="noise-overlay" />

    <header v-show="!isFullscreen" class="header">
      <NuxtLink to="/" class="header-link">
        <img src="~/assets/logo.png" alt="Seqman" class="logo-img">
        <h1 class="logo">Seqman</h1>
      </NuxtLink>
      <p class="subtitle">Stepdeq</p>
    </header>

    <nav v-show="!isFullscreen" class="page-nav">
      <NuxtLink to="/documentation">Manual</NuxtLink>
      <span class="sep">&middot;</span>
      <NuxtLink to="/features">Features</NuxtLink>
      <span class="sep">&middot;</span>
      <NuxtLink to="/screens">Screens</NuxtLink>
      <span class="sep">&middot;</span>
      <NuxtLink to="/faq">FAQ</NuxtLink>
      <span class="sep">&middot;</span>
      <NuxtLink to="/kit-builder">Kit Builder</NuxtLink>
    </nav>

    <div ref="dividerBar" class="divider-bar" :class="{ 'has-close': showClose || isFullscreen, stuck: isStuck }">
      <div class="divider-line" />
      <button
        v-if="isFullWidth"
        class="fullscreen-btn"
        :class="{ active: isFullscreen }"
        :aria-label="isFullscreen ? 'Exit fullscreen' : 'Fullscreen'"
        @click="toggleFullscreen"
      />
      <button
        v-if="showClose"
        class="close-btn"
        aria-label="Close"
        @click="close"
      />
    </div>

    <main class="content">
      <NuxtPage />
    </main>

    <footer v-show="!isFullscreen" class="footer">
      <p>&copy; {{ new Date().getFullYear() }} Seqman &middot; <a href="mailto:hello@seqman.com">hello@seqman.com</a> &middot; <a href="https://www.seqman.com">www.seqman.com</a></p>
      <nav class="footer-links">
        <NuxtLink to="/eula">EULA</NuxtLink>
        <span class="sep">&middot;</span>
        <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
      </nav>
    </footer>
  </div>
</template>

<style>
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #0a0a0a;
  color: #e0e0e0;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

.bg-gradients {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
}

.bg-blob-1 {
  width: 600px;
  height: 600px;
  top: -15%;
  left: -10%;
  background: radial-gradient(circle, rgba(179, 145, 167, 0.06), transparent 70%);
  opacity: 0.8;
}

.bg-blob-2 {
  width: 500px;
  height: 500px;
  top: 30%;
  right: -15%;
  background: radial-gradient(circle, rgba(140, 100, 130, 0.05), transparent 70%);
  opacity: 0.6;
}

.bg-blob-3 {
  width: 800px;
  height: 800px;
  bottom: -10%;
  left: 20%;
  background: radial-gradient(circle, rgba(179, 145, 167, 0.04), transparent 70%);
  opacity: 0.5;
}

.bg-blob-4 {
  width: 400px;
  height: 400px;
  top: 60%;
  left: -5%;
  background: radial-gradient(circle, rgba(160, 120, 150, 0.05), transparent 70%);
  opacity: 0.4;
}

.bg-blob-5 {
  width: 350px;
  height: 350px;
  top: 10%;
  right: 10%;
  background: radial-gradient(circle, rgba(200, 170, 190, 0.03), transparent 70%);
  opacity: 0.3;
}

a {
  color: #b391a7;
  text-decoration: none;
  transition: color 0.3s;
}

a:hover {
  color: #d4b3c8;
  text-decoration: none;
}

.glow {
  position: fixed;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(179, 145, 167, 0.07) 0%,
    rgba(179, 145, 167, 0.04) 20%,
    rgba(179, 145, 167, 0.015) 40%,
    transparent 60%
  );
  pointer-events: none;
  transform: translate(-50%, -50%);
  z-index: 0;
  opacity: 0;
  transition: opacity 1.4s cubic-bezier(0.4, 0, 0.2, 1);
  animation: drift 12s ease-in-out infinite;
}

.glow.visible {
  opacity: 1;
}

.trail-1 {
  width: 500px;
  height: 500px;
}

.trail-2 {
  width: 400px;
  height: 400px;
  opacity: 0;
  transition: opacity 1.8s cubic-bezier(0.4, 0, 0.2, 1);
}
.trail-2.visible { opacity: 0.45; }

.trail-3 {
  width: 300px;
  height: 300px;
  opacity: 0;
  transition: opacity 2.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.trail-3.visible { opacity: 0.25; }

.trail-4 {
  width: 200px;
  height: 200px;
  opacity: 0;
  transition: opacity 2.6s cubic-bezier(0.4, 0, 0.2, 1);
}
.trail-4.visible { opacity: 0.1; }

@keyframes drift {
  0%   { transform: translate(-50%, -50%) translate(0px, 0px) scale(1); }
  12%  { transform: translate(-50%, -50%) translate(30px, -12px) scale(1.05); }
  25%  { transform: translate(-50%, -50%) translate(50px, 0px) scale(1.1); }
  37%  { transform: translate(-50%, -50%) translate(30px, 12px) scale(1.05); }
  50%  { transform: translate(-50%, -50%) translate(0px, 0px) scale(1); }
  62%  { transform: translate(-50%, -50%) translate(-30px, -12px) scale(1.05); }
  75%  { transform: translate(-50%, -50%) translate(-50px, 0px) scale(1.1); }
  87%  { transform: translate(-50%, -50%) translate(-30px, 12px) scale(1.05); }
  100% { transform: translate(-50%, -50%) translate(0px, 0px) scale(1); }
}

.noise {
  position: absolute;
  width: 0;
  height: 0;
}

.noise-overlay {
  position: fixed;
  inset: 0;
  z-index: 99;
  pointer-events: none;
  filter: url(#noise);
  opacity: 0.06;
  width: 100%;
  height: 100%;
}

.page {
  position: relative;
  z-index: 1;
  max-width: 720px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page--full-width {
  max-width: none;
}

.page--fullscreen {
  max-width: none;
  padding: 0;
}

.page--fullscreen .content {
  padding-top: 0;
}

.page--fullscreen .divider-bar {
  padding: 0.5rem 1rem 0.5rem;
}

.header {
  text-align: center;
  padding-bottom: 1.5rem;
}

.divider-bar {
  position: sticky;
  top: -1px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0.75rem 0 3rem;
  background: transparent;
}

.divider-bar.stuck {
  background: linear-gradient(to bottom, rgba(10, 10, 10, 0.95) 0%, rgba(10, 10, 10, 0.6) 25%, rgba(10, 10, 10, 0.25) 50%, rgba(10, 10, 10, 0.05) 75%, transparent 100%);
}

.divider-line {
  flex: 1;
  height: 1px;
  background: #1e1e1e;
}

.close-btn {
  flex-shrink: 0;
  background: none;
  border: 1px solid #2a2a2a;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  transition: border-color 0.3s;
  padding: 0;
  position: relative;
}

.close-btn::before,
.close-btn::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 14px;
  height: 1.5px;
  background: #555;
  border-radius: 1px;
  transition: background 0.3s;
}

.close-btn::before {
  transform: translate(-50%, -50%) rotate(45deg);
}

.close-btn::after {
  transform: translate(-50%, -50%) rotate(-45deg);
}

.close-btn:hover {
  border-color: #d4b3c8;
}

.close-btn:hover::before,
.close-btn:hover::after {
  background: #d4b3c8;
}

.fullscreen-btn {
  flex-shrink: 0;
  background: none;
  border: 1px solid #2a2a2a;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  transition: border-color 0.3s;
  padding: 0;
  position: relative;
}

.fullscreen-btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 14px;
  height: 14px;
  border: 1.5px solid #555;
  border-radius: 2px;
  transform: translate(-50%, -50%);
  transition: border-color 0.3s;
}

.fullscreen-btn.active::before {
  width: 10px;
  height: 10px;
  border-width: 1.5px;
}

.fullscreen-btn.active::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 10px;
  height: 10px;
  border: 1.5px solid #555;
  border-radius: 2px;
  transform: translate(calc(-50% + 3px), calc(-50% - 3px));
  transition: border-color 0.3s;
}

.fullscreen-btn:hover {
  border-color: #d4b3c8;
}

.fullscreen-btn:hover::before,
.fullscreen-btn:hover::after {
  border-color: #d4b3c8;
}

.divider-bar:not(.has-close) {
  padding: 0;
}

.divider-bar:not(.has-close) .divider-line {
  margin: 0;
}

.header-link {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  color: inherit;
  text-decoration: none;
}

.header-link:hover {
  text-decoration: none;
}

.logo-img {
  width: 120px;
  height: auto;
  margin-bottom: 0.75rem;
  transition: filter 0.5s ease;
}

.header-link:hover .logo-img {
  filter: brightness(1.2) sepia(0.3) hue-rotate(280deg) saturate(1.8);
}

.logo {
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #fff;
  transition: color 0.3s;
  cursor: default;
}

.logo:hover {
  color: #d4b3c8;
}

.subtitle {
  font-size: 0.875rem;
  color: #666;
  margin-top: 0.25rem;
}

.page-nav {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 0;
  font-size: 0.85rem;
}

.page-nav .sep {
  color: #333;
}

.content {
  flex: 1;
  padding: 3.5rem 0 2rem;
}

.footer {
  padding-top: 1.5rem;
  border-top: 1px solid #1e1e1e;
  text-align: center;
  font-size: 0.8rem;
  color: #444;
}

.footer a {
  color: #555;
}

.footer a:hover {
  color: #d4b3c8;
}

.footer-links {
  margin-top: 0.5rem;
}

.footer-links a {
  color: #555;
}

.footer-links a:hover {
  color: #d4b3c8;
}

.footer-links .sep {
  margin: 0 0.4rem;
  color: #333;
}
</style>
