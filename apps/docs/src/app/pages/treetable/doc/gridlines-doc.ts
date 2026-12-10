import { DeferredDemo } from '@/app/shared/demo/deferreddemo';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { NodeService } from '@/app/feature/demo-data/nodeservice';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TreeNode } from '@wawjs/ngx-prime/api';
import { TreeTableModule } from '@wawjs/ngx-prime/treetable';

@Component({
    selector: 'app-gridlines-doc',
    standalone: true,
    imports: [TreeTableModule, AppCode, AppDocSectionText, DeferredDemo],
    template: ` <section class="py-6">
        <app-docsectiontext>
            <p>Enabling <i>showGridlines</i> displays grid lines.</p>
        </app-docsectiontext>
        <div class="card">
            <app-p-deferred-demo (demoLoad)="loadDemoData()">
                <p-treetable [value]="files" [scrollable]="true" showGridlines [tableStyle]="{ 'min-width': '50rem' }">
                    <ng-template #header>
                        <tr>
                            <th>Name</th>
                            <th>Size</th>
                            <th>Type</th>
                        </tr>
                    </ng-template>
                    <ng-template #body let-rowNode let-rowData="rowData">
                        <tr [ttRow]="rowNode">
                            <td>
                                <div class="flex items-center gap-2">
                                    <p-treetable-toggler [rowNode]="rowNode" />
                                    <span>{{ rowData.name }}</span>
                                </div>
                            </td>
                            <td>{{ rowData.size }}</td>
                            <td>{{ rowData.type }}</td>
                        </tr>
                    </ng-template>
                </p-treetable>
            </app-p-deferred-demo>
        </div>
        <app-code></app-code>
    </section>`,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class GridlinesDoc {
    private nodeService = inject(NodeService);

    files!: TreeNode[];

    loadDemoData() {
        this.nodeService.getFilesystem().then((files) => (this.files = files));
    }
}
