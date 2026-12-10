import { Product } from '@/app/feature/demo-data/product';
import { ProductService } from '@/app/feature/demo-data/productservice';
import { Component, OnInit, signal, inject } from '@angular/core';
import { DialogService, DynamicDialogRef } from '@wawjs/ngx-prime/dynamicdialog';
import { InfoDemo } from './infodemo';
import { ButtonModule } from '@wawjs/ngx-prime/button';
import { TableModule } from '@wawjs/ngx-prime/table';
@Component({
    standalone: true,
    imports: [ButtonModule, TableModule],
    template: ` <div class="flex justify-end mt-1 mb-4">
            <p-button icon="pi pi-external-link" label="Nested Dialog" [outlined]="true" severity="success" (click)="showInfo()" />
        </div>
        <p-table [value]="products()" responsiveLayout="scroll" [rows]="5">
            <ng-template pTemplate="header">
                <tr>
                    <th pSortableColumn="code">Code</th>
                    <th pSortableColumn="name">Name</th>
                    <th pSortableColumn="year">Image</th>
                    <th pSortableColumn="price">Category</th>
                    <th pSortableColumn="inventoryStatus">Quantity</th>
                    <th style="width:4em"></th>
                </tr>
            </ng-template>
            <ng-template pTemplate="body" let-product>
                <tr>
                    <td>{{ product.code }}</td>
                    <td>{{ product.name }}</td>
                    <td>
                        <img src="/images/demo/product/{{ product.image }}" [alt]="product.image" class="w-16" />
                    </td>
                    <td>{{ product.category }}</td>
                    <td>
                        {{ product.quantity }}
                    </td>
                    <td>
                        <p-button type="button" [text]="true" [rounded]="true" icon="pi pi-plus" (click)="selectProduct(product)"></p-button>
                    </td>
                </tr>
            </ng-template>
        </p-table>`
})
export class ProductListDemo implements OnInit {
    private productService = inject(ProductService);
    private dialogService = inject(DialogService);
    private ref = inject(DynamicDialogRef);

    products = signal(<Product[] | null>[]);

    ngOnInit() {
        this.productService.getProductsSmall().then((products) => this.products.set(products.slice(0, 5)));
    }

    selectProduct(product: Product) {
        this.ref.close(product);
    }

    showInfo() {
        this.dialogService.open(InfoDemo, {
            header: 'Information',
            modal: true,
            dismissableMask: true,
            data: {
                totalProducts: this.products ? this.products.length : 0
            }
        });
    }

    getSeverity(status: string) {
        switch (status) {
            case 'INSTOCK':
                return 'success';
            case 'LOWSTOCK':
                return 'warning';
            case 'OUTOFSTOCK':
                return 'danger';
        }
    }
}
