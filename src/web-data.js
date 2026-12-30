/* Web delivery only. Share a request across views, never their UI or edits. */
(() => {
  'use strict';
  const assets = JSON.parse(document.getElementById('atlas-packs').textContent);
  const requests = new Map();
  const lessons = new Map();
  let searchDetails;

  function installSearch(details) {
    if (globalThis.AtlasCatalog.cards.some(card => card.webPack && !details[card.slug])) {
      throw new Error('Search text does not match this edition.');
    }
    searchDetails = details;
  }

  function install(id, cards) {
    const expected = globalThis.AtlasCatalog.cards.filter(card => card.webPack === id);
    const group = new Map(cards.map(card => [card.slug, card]));
    if (
      !expected.length ||
      expected.length !== group.size ||
      expected.some(card => !group.has(card.slug))
    ) {
      throw new Error('Lesson group does not match this edition.');
    }
    for (const [slug, card] of group) lessons.set(slug, card);
  }

  function available(id) {
    if (id === 'index') return !!globalThis.AtlasMathIndexData && !!searchDetails;
    const entry = globalThis.AtlasCatalog.cards.find(card => card.webPack === id);
    return entry && lessons.has(entry.slug);
  }

  function load(id) {
    if (requests.has(id)) return requests.get(id);
    const request = new Promise((resolve, reject) => {
      const asset = assets[id];
      const script = document.createElement('script');
      script.integrity = asset.integrity;
      script.crossOrigin = 'anonymous';
      script.src = asset.src;
      script.onload = () => (available(id) ? resolve() : reject());
      script.onerror = () => {
        script.remove();
        reject();
      };
      document.head.append(script);
    }).finally(() => requests.delete(id));
    requests.set(id, request);
    return request;
  }

  // Only the latest request at this location may paint. Leaving a view or
  // changing a query removes the status element and cancels its callback.
  function wait(host, ids, label, ready, returnFocus) {
    const missing = ids.filter(id => !available(id));
    if (!missing.length) return false;
    const status = document.createElement('div');
    status.setAttribute('role', 'status');
    status.textContent = 'Opening ' + label + '…';
    host.replaceChildren(status);
    Promise.all(missing.map(load)).then(
      () => {
        if (status.isConnected) ready();
      },
      () => {
        if (!status.isConnected) return;
        status.setAttribute('role', 'alert');
        status.textContent = 'Could not open ' + label + '. ';
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'button';
        retry.textContent = 'Try again';
        retry.onclick = () => {
          // Removing a focused retry button would dismiss the search popup.
          // Focusing the input can itself trigger a new search.
          returnFocus.focus({ preventScroll: true });
          if (status.isConnected && !wait(host, ids, label, ready, returnFocus)) ready();
        };
        status.append(retry);
      }
    );
    return true;
  }

  function waitForRoute(main, parts, ready) {
    const [page, slug] = parts;
    const lesson =
      page === 'card' && globalThis.AtlasCatalog.cards.find(card => card.slug === slug);
    const ids = lesson?.webPack ? [lesson.webPack] : [];
    if (
      page === 'index' ||
      page === 'search' ||
      (page === 'explore' &&
        globalThis.AtlasExploreBrowser.stateFromPath(parts.slice(1)).query.trim()) ||
      (lesson && String(history.state?.mathcardsExplore?.returnHash).includes('/search/'))
    ) {
      ids.push('index');
    }
    const hash = location.hash;
    main.removeAttribute('data-route-pending');
    if (
      !wait(
        main,
        ids,
        lesson ? lesson.title : 'the reference',
        () => {
          if (location.hash !== hash) return;
          main.removeAttribute('data-route-pending');
          ready();
        },
        main
      )
    )
      return false;
    main.setAttribute('data-route-pending', 'true');
    window.scrollTo(0, 0);
    return true;
  }

  globalThis.AtlasWebData = Object.freeze({
    install,
    installSearch,
    searchDetails: card => (card.webPack ? searchDetails[card.slug] : card),
    card: slug => lessons.get(slug),
    waitForRoute,
    waitForIndex: (host, ready, returnFocus) =>
      wait(host, ['index'], 'the reference', ready, returnFocus)
  });
})();
