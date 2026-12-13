// Ease into the cursor at the same speed on 60 and 120 Hz displays.
const glow = document.querySelector('.cursor-glow');
const canGlow = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
let x, y, targetX, targetY, lastTime, glowFrame;
function moveGlow(time) {
  const ease = 1 - Math.exp(-Math.max(1, time - lastTime) / 78);
  lastTime = time;
  x += (targetX - x) * ease;
  y += (targetY - y) * ease;
  glow.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
  glowFrame = Math.hypot(targetX - x, targetY - y) > .3 ? requestAnimationFrame(moveGlow) : null;
}
function hideGlow() {
  glow.classList.remove('visible');
  cancelAnimationFrame(glowFrame);
  glowFrame = null;
  x = undefined;
}
document.addEventListener('pointermove', event => {
  if (!canGlow.matches || event.pointerType !== 'mouse') return;
  targetX = event.clientX;
  targetY = event.clientY;
  if (x === undefined) {
    x = targetX;
    y = targetY;
    glow.classList.add('visible');
  }
  if (!glowFrame) {
    lastTime = performance.now() - 12;
    glowFrame = requestAnimationFrame(moveGlow);
  }
}, {passive: true});
document.documentElement.addEventListener('pointerleave', hideGlow);
window.addEventListener('blur', hideGlow);
canGlow.addEventListener('change', hideGlow);
