import { ConfigService } from '@/app/feature/config/config.service';
import { TopbarComponent } from '@/app/layouts/topbar/topbar.component';
import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-landing',
    imports: [TopbarComponent, RouterLink],
    templateUrl: './landing.component.html'
})
export class LandingComponent {
    private readonly _config = inject(ConfigService);

    readonly isDarkMode = this._config.darkMode;

    constructor() {
        inject(Title).setTitle('ngx-prime - Angular UI Component Library');
        inject(Meta).updateTag({
            name: 'description',
            content: 'An independent MIT-licensed Angular UI component library maintained by Web Art Work.'
        });
    }
}
