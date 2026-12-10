import { AppDocPtViewer } from '@/app/shared/doc/app.docptviewer';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SliderModule } from '@wawjs/ngx-prime/slider';

@Component({
    selector: 'app-slider-pt-viewer',
    standalone: true,
    imports: [AppDocPtViewer, SliderModule, FormsModule],
    template: `
        <app-docptviewer [docs]="docs">
            <p-slider [(ngModel)]="value" class="w-56"></p-slider>
        </app-docptviewer>
    `
})
export class PTViewer {
    value!: number;

    docs = [{ data: 'Slider', key: 'Slider' }];
}
