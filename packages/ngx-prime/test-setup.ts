// jsdom has no ResizeObserver; components such as TabList observe their size in the browser.
class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
}

globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

// Overlays attach to document.body; clear them so one spec never sees another spec's dialog.
afterEach(() => {
    document.body.innerHTML = '';
});

// jsdom never runs CSS animations, so ask for reduced motion: ngx-prime then opens and closes with no duration.
if (typeof window.matchMedia !== 'function') {
    window.matchMedia = (query: string) =>
        ({
            matches: query.includes('prefers-reduced-motion'),
            media: query,
            onchange: null,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
            addListener: () => undefined,
            removeListener: () => undefined,
            dispatchEvent: () => false
        }) as MediaQueryList;
}
