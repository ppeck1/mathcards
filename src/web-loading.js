/* Inlined before the ordered web scripts. Never reload a running session. */
(() => {
  const main = document.getElementById('main');
  const message = main.querySelector('[role="status"]');
  const progress = document.createElement('progress');
  progress.setAttribute('aria-label', 'Atlas components loaded');
  let loaded = 0;

  function count(event) {
    if (!event.target.matches?.('script[defer][src]')) return;
    progress.value = ++loaded;
  }
  // The stylesheet can block this script. Count that wait from navigation.
  const progressDelay = Math.max(0, 1500 - performance.now());
  const timer = setTimeout(() => {
    if (!message.isConnected || main.hasAttribute('data-app-error')) return;
    message.textContent = 'Loading lessons and diagrams…';
    progress.max = document.querySelectorAll('script[defer][src]').length;
    progress.value = loaded;
    main.append(progress);
  }, progressDelay);

  function cleanup() {
    clearTimeout(timer);
    window.removeEventListener('error', failed, true);
    document.removeEventListener('load', count, true);
  }
  function failed(event) {
    if (event && event.target !== window && !event.target.matches?.('script[defer][src]')) return;
    cleanup();
    if (main.hasAttribute('data-app-ready') || main.hasAttribute('data-app-error')) return;
    main.setAttribute('data-app-error', 'true');
    // Recovery must be usable even when the missing file is the stylesheet.
    const fallback = document.createElement('style');
    fallback.textContent = `
      body {margin:0 auto; max-width:36rem; padding:1.25rem; background:#f5f6ef;
        color:#173532; font:1rem/1.6 system-ui,sans-serif; overflow-wrap:anywhere}
      body:has(#main[data-app-error]) .topbar, .footer > span, .skip {display:none}
      #main, .footer {display:block; min-height:0; margin:0; padding:0; border:none}
      #main h1 {font:normal 2rem/1.2 Georgia,serif}
      #main button, .offline-download {display:inline-block; min-height:44px;
        box-sizing:border-box; padding:12px 16px; font:inherit}
      #main button {border:0; border-radius:8px; color:white; background:#245849; cursor:pointer}
      .offline-download {color:#20554a; margin:12px 0; padding-left:0; text-decoration:underline}`;
    document.head.append(fallback);
    const heading = document.createElement('h1');
    heading.textContent = 'Expression Atlas';
    const problem = document.createElement('p');
    problem.setAttribute('role', 'alert');
    problem.textContent =
      'The atlas could not finish loading. Try again or download the offline atlas below.';
    const retry = document.createElement('button');
    retry.className = 'button';
    retry.type = 'button';
    retry.textContent = 'Try again';
    retry.onclick = () => location.reload();
    main.replaceChildren(heading, problem, retry);
  }

  window.addEventListener('error', failed, true);
  document.addEventListener('load', count, true);
  document.addEventListener(
    'DOMContentLoaded',
    () => {
      cleanup();
      if (!main.hasAttribute('data-app-ready') && !main.hasAttribute('data-route-pending'))
        failed();
    },
    { once: true }
  );
  // The preceding same-origin stylesheet blocks this script. A failed fetch
  // can still leave a sheet object whose rules are empty or inaccessible.
  try {
    if (!document.querySelector('link[rel="stylesheet"]')?.sheet?.cssRules.length) failed();
  } catch {
    failed();
  }
})();
