import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Service, signal } from '@angular/core';
import { DomHandler } from '@wawjs/ngx-prime/dom';
import type { AppState } from './config.interface';

/** Site-wide UI state: color scheme, theme palette and the mobile menu. */
@Service()
export class ConfigService {
    private readonly _document = inject(DOCUMENT);

    readonly appState = signal<AppState>({
        preset: 'Aura',
        primary: 'noir',
        surface: null,
        darkTheme: false,
        menuActive: false,
        RTL: false
    });

    readonly designerActive = signal(false);

    /** True for one tick after a palette or scheme change, so the configurator can skip transitions. */
    readonly transitionComplete = signal(false);

    readonly darkMode = computed(() => this.appState().darkTheme);

    readonly menuActive = computed(() => this.appState().menuActive);

    readonly primaryPalette = computed(() => this.appState().primary);

    readonly surfacePalette = computed(() => this.appState().surface);

    constructor() {
        effect(() => {
            const dark = this.darkMode();

            void this.primaryPalette();
            void this.surfacePalette();

            this._document.documentElement.classList.toggle('p-dark', dark);
            this.transitionComplete.set(true);
            setTimeout(() => this.transitionComplete.set(false));
        });
    }

    toggleDarkMode(): void {
        this.appState.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    }

    showMenu(): void {
        this.appState.update((state) => ({ ...state, menuActive: true }));
        DomHandler.blockBodyScroll('blocked-scroll');
    }

    hideMenu(): void {
        this.appState.update((state) => ({ ...state, menuActive: false }));
        DomHandler.unblockBodyScroll('blocked-scroll');
    }

    toggleMenu(): void {
        if (this.menuActive()) {
            this.hideMenu();
        } else {
            this.showMenu();
        }
    }

    toggleDesigner(): void {
        this.designerActive.update((active) => !active);
    }
}
