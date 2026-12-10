import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Product } from '@/app/feature/demo-data/product';
import { ProductService } from '@/app/feature/demo-data/productservice';
import { CommonModule } from '@angular/common';
import { Component, signal, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DataViewModule } from '@wawjs/ngx-prime/dataview';
import { SelectButtonModule } from '@wawjs/ngx-prime/selectbutton';
import { SkeletonModule } from '@wawjs/ngx-prime/skeleton';

@Component({
    selector: 'app-loading-doc',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule, DataViewModule, SkeletonModule, SelectButtonModule, AppCode, AppDocSectionText],
    providers: [ProductService],
    template: `
        <app-docsectiontext>
            <p>While data is being loaded. <a routerLink="/skeleton">Skeleton</a> component may be used to indicate the busy state.</p>
        </app-docsectiontext>
        <div class="card">
            <p-dataview #dv [value]="products()" [layout]="layout">
                <ng-template #header>
                    <div class="flex justify-end">
                        <p-selectbutton [(ngModel)]="layout" [options]="options" [allowEmpty]="false">
                            <ng-template #item let-option>
                                <i [class]="option === 'list' ? 'pi pi-bars' : 'pi pi-table'"></i>
                            </ng-template>
                        </p-selectbutton>
                    </div>
                </ng-template>
                <ng-template #list let-items>
                    <div class="flex flex-col">
                        @for (i of counterArray(6); track i; let first = $first) {
                            <div>
                                <div class="flex flex-col xl:flex-row xl:items-start p-6 gap-6" [ngClass]="{ 'border-t border-surface-200 dark:border-surface-700': !first }">
                                    <p-skeleton class="!w-9/12 sm:!w-64 xl:!w-40 !h-24 mx-auto" />
                                    <div class="flex flex-col sm:flex-row justify-between items-center xl:items-start flex-1 gap-6">
                                        <div class="flex flex-col items-center sm:items-start gap-4">
                                            <p-skeleton width="8rem" height="2rem" />
                                            <p-skeleton width="6rem" height="1rem" />
                                            <div class="flex items-center gap-4">
                                                <p-skeleton width="6rem" height="1rem" />
                                                <p-skeleton width="3rem" height="1rem" />
                                            </div>
                                        </div>
                                        <div class="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2">
                                            <p-skeleton width="4rem" height="2rem" />
                                            <p-skeleton size="3rem" shape="circle" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        }
                    </div>
                </ng-template>
                <ng-template #grid let-items>
                    <div class="grid grid-cols-12 gap-4">
                        @for (i of counterArray(6); track i; let first = $first) {
                            <div class="col-span-12 sm:col-span-6 xl:col-span-4 p-2">
                                <div class="p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded">
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <p-skeleton width="6rem" height="2rem" />
                                        <p-skeleton width="3rem" height="1rem" />
                                    </div>
                                    <div class="flex flex-col items-center gap-4 py-8">
                                        <p-skeleton height="10rem" class="w-3/4" class="w-3/4" />
                                        <p-skeleton width="8rem" height="2rem" />
                                        <p-skeleton width="6rem" height="1rem" />
                                    </div>
                                    <div class="flex items-center justify-between">
                                        <p-skeleton width="4rem" height="2rem" />
                                        <p-skeleton width="6rem" height="1rem" shape="circle" size="3rem" />
                                    </div>
                                </div>
                            </div>
                        }
                    </div>
                </ng-template>
            </p-dataview>
        </div>
        <app-code [extFiles]="['Product']"></app-code>
    `
})
export class LoadingDoc implements OnInit {
    private productService = inject(ProductService);

    layout: 'grid' | 'list' = 'grid';

    products = signal<any>([]);

    options: string[] = ['list', 'grid'];

    getSeverity(product: Product) {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    }

    counterArray(n: number): any[] {
        return Array(n);
    }

    ngOnInit() {
        this.productService.getProducts().then((data) => this.products.set([...data.slice(0, 12)]));
    }
}
