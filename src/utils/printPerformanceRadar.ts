export function triggerPerformanceRadarPrint(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  document.body.classList.remove('printing-dealership-dossier');
  document.body.classList.add('printing-performance-radar');

  let cleanedUp = false;
  let fallbackTimerId = 0;

  const cleanup = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    window.clearTimeout(fallbackTimerId);
    document.body.classList.remove('printing-performance-radar');
    window.removeEventListener('afterprint', cleanup);
  };

  window.addEventListener('afterprint', cleanup);
  window.dispatchEvent(new Event('resize'));

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      window.print();
      fallbackTimerId = window.setTimeout(cleanup, 1500);
    });
  });
}
