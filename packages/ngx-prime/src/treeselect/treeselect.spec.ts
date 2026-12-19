import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeSelectModule } from '@wawjs/ngx-prime/treeselect';
import { query, queryAll, render, settle } from '../../testing';
import type { TreeNode } from '@wawjs/ngx-prime/api';

// PrimeNG TreeSelect docs markup with a small tree.
@Component({
    imports: [TreeSelectModule, FormsModule],
    template: `<p-treeselect class="md:w-80 w-full" [(ngModel)]="selectedNodes" [options]="nodes" placeholder="Select Item" />`
})
class Host {
    selectedNodes: TreeNode | undefined;
    nodes: TreeNode[] = [
        {
            key: '0',
            label: 'Documents',
            children: [
                { key: '0-0', label: 'Work' },
                { key: '0-1', label: 'Home' }
            ]
        },
        { key: '1', label: 'Events' }
    ];
}

describe('TreeSelect with PrimeNG markup', () => {
    it('renders a closed combobox with the placeholder', async () => {
        const { el } = await render(Host);
        expect(query(el, '[role="combobox"]').getAttribute('aria-expanded')).toBe('false');
        expect(el.textContent).toContain('Select Item');
    });

    it('opens a tree and selects the clicked node', async () => {
        const { fixture, el, host } = await render(Host);
        // TreeSelect opens on mousedown, as in PrimeNG.
        query(el, '.p-treeselect-label').dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        await settle(fixture);
        const items = queryAll(document.body, '[role="treeitem"]');
        expect(items.map((i) => i.getAttribute('aria-label'))).toEqual(['Documents', 'Events']);

        query(items[1], '.p-tree-node-content').click();
        await settle(fixture);
        expect(host.selectedNodes?.key).toBe('1');
        expect(el.textContent).toContain('Events');
    });
});
