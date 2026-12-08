import type { MenuItem } from '@/app/feature/config/config.interface';
import { NgClass } from '@angular/common';
import { booleanAttribute, Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { StyleClass } from '@wawjs/ngx-prime/styleclass';
import { Tag } from '@wawjs/ngx-prime/tag';

@Component({
    selector: '[appMenuItem]',
    imports: [NgClass, StyleClass, RouterLink, RouterLinkActive, Tag],
    templateUrl: './menu-item.component.html'
})
export class MenuItemComponent {
    private readonly _router = inject(Router);

    readonly item = input.required<MenuItem>();

    readonly root = input(true, { transform: booleanAttribute });

    readonly exactMatch = { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' } as const;

    /** A root group stays collapsed unless it contains the current page. */
    isCollapsed(item: MenuItem): boolean {
        const url = this._router.url.split('#')[0];

        return !!item.children && !item.children.some((child) => child.routerLink === url || child.children?.some((grandchild) => grandchild.routerLink === url));
    }
}
