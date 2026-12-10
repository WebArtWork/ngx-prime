import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ButtonDirective, ButtonLabel } from '@wawjs/ngx-prime/button';

interface Template {
    name: string;
    image: string;
    description: string;
    preview?: string;
    source: string;
}

@Component({
    selector: 'app-templates',
    templateUrl: './templates.component.html',
    imports: [ButtonDirective, ButtonLabel]
})
export class TemplatesComponent {
    private titleService = inject(Title);
    private metaService = inject(Meta);

    readonly templates: Template[] = [
        {
            name: 'ngx-prime Default',
            image: '/images/templates/default.webp',
            description: 'Admin and business starter with dashboards, users, ecommerce and project pages, translations and runtime theming.',
            preview: 'https://ngx-prime-default.webart.work',
            source: 'https://github.com/WebArtWork/ngx-prime-default.webart.work'
        },
        {
            name: 'ngx-prime Butterfly',
            image: '/images/templates/butterfly.webp',
            description: 'The default starter with the Butterfly look: a dark, high-contrast theme for business apps behind a sign-in.',
            source: 'https://github.com/WebArtWork/ngx-prime-butterfly.webart.work'
        },
        {
            name: 'ngx-prime Sakai',
            image: '/images/templates/sakai.webp',
            description: 'Sakai admin template running on ngx-prime: dashboard, UI kit pages, CRUD and landing page.',
            preview: 'https://ngx-prime-sakai.webart.work',
            source: 'https://github.com/WebArtWork/ngx-prime-sakai.webart.work'
        }
    ];

    constructor() {
        this.titleService.setTitle('Angular Application Templates - ngx-prime');
        this.metaService.updateTag({ name: 'description', content: 'Free Angular application templates built on ngx-prime.' });
    }
}
