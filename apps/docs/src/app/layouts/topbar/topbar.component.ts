import Versions from '@/data/versions.json';
import { ConfigService } from '@/app/feature/config/config.service';
import { ConfiguratorComponent } from '@/app/layouts/configurator/configurator.component';
import { DOCUMENT } from '@angular/common';
import { afterNextRender, booleanAttribute, Component, DestroyRef, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StyleClass } from '@wawjs/ngx-prime/styleclass';

@Component({
    selector: 'app-topbar',
    imports: [StyleClass, RouterLink, ConfiguratorComponent],
    templateUrl: './topbar.component.html'
})
export class TopbarComponent {
    private readonly _config = inject(ConfigService);
    private readonly _document = inject(DOCUMENT);
    private readonly _destroyRef = inject(DestroyRef);

    readonly showConfigurator = input(true, { transform: booleanAttribute });

    readonly showMenuButton = input(true, { transform: booleanAttribute });

    readonly versions = Versions;

    readonly isDarkMode = this._config.darkMode;

    readonly sticky = signal(false);

    constructor() {
        afterNextRender(() => {
            const view = this._document.defaultView;

            if (!view) {
                return;
            }

            const onScroll = () => this.sticky.set(view.scrollY > 0);

            view.addEventListener('scroll', onScroll, { passive: true });
            this._destroyRef.onDestroy(() => view.removeEventListener('scroll', onScroll));
        });
    }

    toggleMenu(): void {
        this._config.toggleMenu();
    }

    toggleDesigner(): void {
        this._config.toggleDesigner();
    }

    toggleDarkMode(): void {
        this._config.toggleDarkMode();
    }
}
