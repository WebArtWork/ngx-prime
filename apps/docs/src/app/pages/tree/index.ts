import { AppDoc } from '@/app/shared/doc/app.doc';
import { AccessibilityDoc } from '@/app/pages/tree/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/tree/doc/basic-doc';
import { CheckboxDoc } from '@/app/pages/tree/doc/checkbox-doc';
import { ContextMenuDoc } from '@/app/pages/tree/doc/contextmenu-doc';
import { ControlledDoc } from '@/app/pages/tree/doc/controlled-doc';
import { MultipleDragDropDoc } from '@/app/pages/tree/doc/dragdrop/multipledragdropdoc';
import { SingleDragDropDoc } from '@/app/pages/tree/doc/dragdrop/singledragdropdoc';
import { EventDoc } from '@/app/pages/tree/doc/event-doc';
import { FilterDoc } from '@/app/pages/tree/doc/filter-doc';
import { ImportDoc } from '@/app/pages/tree/doc/import-doc';
import { LazyDoc } from '@/app/pages/tree/doc/lazy-doc';
import { MultipleDoc } from '@/app/pages/tree/doc/multiple-doc';
import { PTComponent } from '@/app/pages/tree/doc/pt/PTComponent';
import { SingleDoc } from '@/app/pages/tree/doc/single-doc';
import { TemplateDoc } from '@/app/pages/tree/doc/template-doc';
import { VirtualScrollDoc } from '@/app/pages/tree/doc/virtualscroll-doc';
import { LazyVirtualScrollDoc } from '@/app/pages/tree/doc/virtualscrolllazy-doc';
import { Component } from '@angular/core';

@Component({
    template: `<app-doc docTitle="Angular Tree Component" header="Tree" description="Tree is used to display hierarchical data." [docs]="docs" [apiDocs]="['Tree', 'TreeNode']" [ptDocs]="ptComponent" themeDocs="tree"></app-doc>`,
    standalone: true,
    imports: [AppDoc]
})
export class TreeDemo {
    ptComponent = PTComponent;

    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'controlled',
            label: 'Controlled',
            component: ControlledDoc
        },
        {
            id: 'selection',
            label: 'Selection',
            children: [
                {
                    id: 'single',
                    label: 'Single',
                    component: SingleDoc
                },
                {
                    id: 'multiple',
                    label: 'Multiple',
                    component: MultipleDoc
                },
                {
                    id: 'checkbox',
                    label: 'Checkbox',
                    component: CheckboxDoc
                }
            ]
        },
        {
            id: 'event',
            label: 'Events',
            component: EventDoc
        },
        {
            id: 'lazy',
            label: 'Lazy',
            component: LazyDoc
        },
        {
            id: 'template',
            label: 'Template',
            component: TemplateDoc
        },
        {
            id: 'filter',
            label: 'Filter',
            component: FilterDoc
        },
        {
            id: 'virtualscroll',
            label: 'Virtual Scroll',
            children: [
                {
                    id: 'preload',
                    label: 'Preload',
                    component: VirtualScrollDoc
                },
                {
                    id: 'lazyvirtualscroll',
                    label: 'Lazy',
                    component: LazyVirtualScrollDoc
                }
            ]
        },
        {
            id: 'dragdrop',
            label: 'DragDrop',

            children: [
                {
                    id: 'dragdrop-single',
                    label: 'Single',
                    component: SingleDragDropDoc
                },
                {
                    id: 'dragdrop-multiple',
                    label: 'Multiple',
                    component: MultipleDragDropDoc
                }
            ]
        },
        {
            id: 'contextmenu',
            label: 'Context Menu',
            component: ContextMenuDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
