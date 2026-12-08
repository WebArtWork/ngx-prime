import MenuData from '@/data/menu.json';
import { ConfigService } from '@/app/feature/config/config.service';
import type { MenuItem } from '@/app/feature/config/config.interface';
import { afterNextRender, Component, DestroyRef, ElementRef, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { MenuItemComponent } from './menu-item.component';

@Component({
    selector: 'app-menu',
    imports: [MenuItemComponent],
    template: `<aside>
        <nav>
            <ol class="layout-menu">
                @for (item of menu; track item.name) {
                    <li appMenuItem [item]="item" [root]="true"></li>
                }
            </ol>
        </nav>
    </aside>`,
    host: {
        class: 'layout-sidebar',
        '[class.active]': 'isActive()'
    }
})
export class MenuComponent {
    private readonly _config = inject(ConfigService);
    private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
    private readonly _router = inject(Router);
    private readonly _destroyRef = inject(DestroyRef);

    readonly menu = MenuData.data as MenuItem[];

    readonly isActive = this._config.menuActive;

    constructor() {
        afterNextRender(() => {
            setTimeout(() => this._scrollToActiveItem(), 1);

            const subscription = this._router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
                if (this.isActive()) {
                    this._config.hideMenu();
                }
            });

            this._destroyRef.onDestroy(() => subscription.unsubscribe());
        });
    }

    private _scrollToActiveItem(): void {
        const active = this._el.nativeElement.querySelector<HTMLElement>('.router-link-active');

        if (!active) {
            return;
        }

        const rect = active.getBoundingClientRect();
        const visible = rect.top >= 0 && rect.left >= 0 && rect.bottom <= window.innerHeight;

        if (!visible) {
            active.scrollIntoView({ block: 'center' });
        }
    }
}
