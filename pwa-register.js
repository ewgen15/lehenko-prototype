// Реєстрація service worker. Лише на https: (localhost, 127.0.0.1 і file: пропускаємо). Помилки не показуються.
(function () {
  try {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:') return;
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  } catch (e) {
    // тиха відмова: прототип працює і без service worker
  }
})();
