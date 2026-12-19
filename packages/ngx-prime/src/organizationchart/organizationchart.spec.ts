import { Component } from '@angular/core';
import type { TreeNode } from '@wawjs/ngx-prime/api';
import { OrganizationChartModule } from '@wawjs/ngx-prime/organizationchart';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG OrganizationChart docs markup.
@Component({
    imports: [OrganizationChartModule],
    template: `<p-organization-chart [value]="data" [collapsible]="true" />`
})
class Host {
    data: TreeNode[] = [
        {
            label: 'Argentina',
            expanded: true,
            children: [{ label: 'Croatia' }, { label: 'France' }]
        }
    ];
}

describe('OrganizationChart with PrimeNG markup', () => {
    it('renders every node label', async () => {
        const { el } = await render(Host);
        expect(queryAll(el, '.p-organizationchart-node').map((n) => n.textContent?.trim())).toEqual(['Argentina', 'Croatia', 'France']);
    });

    it('collapses a node with its toggle', async () => {
        const { fixture, el } = await render(Host);
        query(el, '.p-organizationchart-node-toggle-button').click();
        await settle(fixture);
        expect(
            queryAll(el, '.p-organizationchart-node')
                .filter((n) => n.offsetParent !== null || n.checkVisibility?.() !== false)
                .map((n) => n.textContent?.trim())
        ).toContain('Argentina');
        expect(fixture.componentInstance.data[0].expanded).toBe(false);
    });
});
