import { ConfigService } from '@/app/feature/config/config.service';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../footer/footer.component';
import { MenuComponent } from '../menu/menu.component';
import { TopbarComponent } from '../topbar/topbar.component';

/** Shell of every documentation page: top bar, side menu, content and footer. */
@Component({
    selector: 'app-main',
    imports: [RouterOutlet, FooterComponent, MenuComponent, TopbarComponent],
    template: `
        <div class="layout-wrapper">
            <app-topbar />
            @if (isMenuActive()) {
                <div class="layout-mask" (click)="hideMenu()" animate.enter="px-modal-enter" animate.leave="px-modal-leave"></div>
            }
            <div class="layout-content">
                <app-menu />
                <div class="layout-content-slot">
                    <router-outlet />
                </div>
            </div>
            <app-footer />
        </div>
    `
})
export class MainComponent {
    private readonly _config = inject(ConfigService);

    readonly isMenuActive = this._config.menuActive;

    hideMenu(): void {
        this._config.hideMenu();
    }
}
