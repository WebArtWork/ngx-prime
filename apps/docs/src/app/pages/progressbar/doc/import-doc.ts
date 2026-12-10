import { Code } from '@/app/feature/doc/code';
import { Component } from '@angular/core';
import { AppCode } from '@/app/shared/doc/app.code';

@Component({
    selector: 'app-import-doc',
    standalone: true,
    imports: [AppCode],
    template: ` <app-code [code]="code" [hideToggleCode]="true"></app-code> `
})
export class ImportDoc {
    code: Code = {
        typescript: `import { ProgressBarModule } from '@wawjs/ngx-prime/progressbar';
// For dynamic progressbar demo
import { ToastModule } from '@wawjs/ngx-prime/toast';`
    };
}
