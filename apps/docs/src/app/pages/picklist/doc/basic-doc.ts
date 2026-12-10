import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Product } from '@/app/feature/demo-data/product';
import { ProductService } from '@/app/feature/demo-data/productservice';
import { Component, inject, OnInit, signal } from '@angular/core';
import { PickListModule } from '@wawjs/ngx-prime/picklist';

@Component({
    selector: 'app-basic-doc',
    standalone: true,
    imports: [PickListModule, AppCode, AppDocSectionText],
    providers: [ProductService],
    template: `
        <app-docsectiontext>
            <p>
                PickList is used as a controlled input with <i>source</i> and <i>target</i> properties. Content of a list item needs to be defined with the <i>item</i> template that receives an object in the list as parameter. Drag & drop
                functionality depends on <i>&#64;angular/cdk</i> package.
            </p>
        </app-docsectiontext>
        <div class="card">
            <p-picklist [source]="sourceProducts()" [target]="targetProducts()" [dragdrop]="true" [responsive]="true" breakpoint="1400px">
                <ng-template let-item #item>
                    {{ item.name }}
                </ng-template>
            </p-picklist>
        </div>
        <app-code [extFiles]="['Product']"></app-code>
    `
})
export class BasicDoc implements OnInit {
    private carService = inject(ProductService);

    sourceProducts = signal<Product[]>([]);

    targetProducts = signal<Product[]>([]);

    ngOnInit() {
        this.carService.getProductsSmall().then((products) => {
            this.sourceProducts.set(products);
        });
    }
}
