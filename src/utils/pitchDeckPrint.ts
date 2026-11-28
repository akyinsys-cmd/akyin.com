export type PitchDeckScope = 'service' | 'quotation';

export function triggerClientPitchDeckPrint(scope: PitchDeckScope = 'service'): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  document.body.classList.remove(
    'printing-dealership-dossier',
    'printing-performance-radar',
    'printing-client-pitch-deck',
    'printing-pitch-scope-service',
    'printing-pitch-scope-quotation'
  );

  document.body.classList.add('printing-client-pitch-deck');
  document.body.classList.add(
    scope === 'quotation' ? 'printing-pitch-scope-quotation' : 'printing-pitch-scope-service'
  );

  let cleanedUp = false;
  let fallbackTimerId = 0;

  const cleanup = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    window.clearTimeout(fallbackTimerId);
    document.body.classList.remove(
      'printing-client-pitch-deck',
      'printing-pitch-scope-service',
      'printing-pitch-scope-quotation'
    );
    window.removeEventListener('afterprint', cleanup);
  };

  window.addEventListener('afterprint', cleanup);

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      window.print();
      fallbackTimerId = window.setTimeout(cleanup, 1500);
    });
  });
}
