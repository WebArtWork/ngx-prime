import { Component } from '@angular/core';
import type { TreeNode } from '@wawjs/ngx-prime/api';
import { TreeTableModule } from '@wawjs/ngx-prime/treetable';
import { query, queryAll, render, settle } from '../../testing';

// PrimeNG TreeTable docs markup.
@Component({
    imports: [TreeTableModule],
    template: `
        <p-treetable [value]="files" [scrollable]="true" [tableStyle]="{ 'min-width': '50rem' }">
            <ng-template #header>
                <tr>
                    <th>Name</th>
                    <th>Size</th>
                </tr>
            </ng-template>
            <ng-template #body let-rowNode let-rowData="rowData">
                <tr [ttRow]="rowNode">
                    <td>
                        <p-treetable-toggler [rowNode]="rowNode" />
                        <span>{{ rowData.name }}</span>
                    </td>
                    <td>{{ rowData.size }}</td>
                </tr>
            </ng-template>
        </p-treetable>
    `
})
class Host {
    files: TreeNode[] = [{ data: { name: 'Applications', size: '200mb' }, children: [{ data: { name: 'Editor', size: '25mb' } }] }, { data: { name: 'Cloud', size: '20mb' } }];
}

const names = (el: HTMLElement) => queryAll(el, 'tbody tr').map((row) => row.querySelector('span')?.textContent?.trim());

describe('TreeTable with PrimeNG markup', () => {
    it('renders the root rows as collapsed tree rows', async () => {
        const { el } = await render(Host);
        expect(names(el)).toEqual(['Applications', 'Cloud']);
        const first = queryAll(el, 'tbody tr')[0];
        expect(first.getAttribute('role')).toBe('row');
        expect(first.getAttribute('aria-expanded')).toBe('false');
        expect(first.getAttribute('aria-level')).toBe('1');
    });

    it('expands a row with its toggler', async () => {
        const { fixture, el } = await render(Host);
        query(el, 'p-treetable-toggler button').click();
        await settle(fixture);
        expect(names(el)).toEqual(['Applications', 'Editor', 'Cloud']);
        expect(queryAll(el, 'tbody tr')[0].getAttribute('aria-expanded')).toBe('true');
    });
});
