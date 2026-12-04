declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Structur event tracking ringan. Event hanya dikirim jika GTM/dataLayer
 * memang tersedia dan dikonfigurasi. Tidak ada tracking palsu atau data pribadi
 * yang dikirim otomatis ke pihak ketiga.
 */
export function trackEvent(
  event: string,
  payload: Record<string, unknown> = {},
): void {
  if (typeof window === "undefined") return;
  if (!Array.isArray(window.dataLayer)) return;

  window.dataLayer.push({ event, ...payload });
}
