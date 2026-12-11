if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {
    // The development server and non-secure origins do not provide the export worker.
  });
}
