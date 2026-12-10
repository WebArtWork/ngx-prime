import { DeferredDemo } from '@/app/shared/demo/deferreddemo';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { NodeService } from '@/app/feature/demo-data/nodeservice';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { TreeNode } from '@wawjs/ngx-prime/api';
import { ButtonModule } from '@wawjs/ngx-prime/button';
import { TreeTableModule } from '@wawjs/ngx-prime/treetable';

@Component({
    selector: 'app-controlled-doc',
    standalone: true,
    imports: [TreeTableModule, ButtonModule, AppCode, AppDocSectionText, DeferredDemo],
    template: ` <app-docsectiontext>
            <p>Expansion state is controlled with <i>expandedKeys</i> property.</p>
        </app-docsectiontext>
        <div class="card">
            <p-button (click)="toggleApplications()" label="Toggle Applications" class="block mb-4" />
            <app-p-deferred-demo (demoLoad)="loadDemoData()">
                <p-treetable [value]="files" [scrollable]="true" [tableStyle]="{ 'min-width': '50rem' }">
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
        <app-code></app-code>`,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ControlledDoc {
    private nodeService = inject(NodeService);
    private cd = inject(ChangeDetectorRef);

    files!: TreeNode[];

    loadDemoData() {
        this.nodeService.getFilesystem().then((files) => {
            this.files = files.slice(0, 5);
            this.cd.markForCheck();
        });
    }

    toggleApplications() {
        if (this.files && this.files.length > 0) {
            const newFiles = [...this.files];

            newFiles[0] = { ...newFiles[0], expanded: !newFiles[0].expanded };
            this.files = newFiles;
        }
    }
}
