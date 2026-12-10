import { DeferredDemo } from '@/app/shared/demo/deferreddemo';
import { AppCode } from '@/app/shared/doc/app.code';
import { AppDocSectionText } from '@/app/shared/doc/app.docsectiontext';
import { Customer } from '@/app/feature/demo-data/customer';
import { CustomerService } from '@/app/feature/demo-data/customerservice';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableModule } from '@wawjs/ngx-prime/table';
import { ToggleButtonModule } from '@wawjs/ngx-prime/togglebutton';

@Component({
    selector: 'app-frozencolumns-doc',
    standalone: true,
    imports: [CommonModule, FormsModule, TableModule, ToggleButtonModule, AppDocSectionText, AppCode, DeferredDemo],
    template: ` <app-docsectiontext>
            <p>Certain columns can be frozen by using the <i>pFrozenColumn</i> directive of the table component. In addition, <i>alignFrozen</i> is available to define whether the column should be fixed on the left or right.</p>
        </app-docsectiontext>
        <app-p-deferred-demo (demoLoad)="loadDemoData()">
            <div class="card">
                <p-togglebutton [(ngModel)]="balanceFrozen" [onIcon]="'pi pi-lock'" offIcon="pi pi-lock-open" [onLabel]="'Balance'" offLabel="Balance" />

                <p-table [value]="customers" [scrollable]="true" scrollHeight="400px" class="mt-4">
                    <ng-template #header>
                        <tr>
                            <th style="min-width:200px" pFrozenColumn class="font-bold">Name</th>
                            <th style="min-width:100px">Id</th>
                            <th style="min-width:200px">Country</th>
                            <th style="min-width:200px">Date</th>
                            <th style="min-width:200px">Company</th>
                            <th style="min-width:200px">Status</th>
                            <th style="min-width:200px">Activity</th>
                            <th style="min-width:200px">Representative</th>
                            <th style="min-width:200px" alignFrozen="right" pFrozenColumn [frozen]="balanceFrozen" [ngClass]="{ 'font-bold': balanceFrozen }">Balance</th>
                        </tr>
                    </ng-template>
                    <ng-template #body let-customer>
                        <tr>
                            <td pFrozenColumn class="font-bold">{{ customer.name }}</td>
                            <td style="min-width:100px">{{ customer.id }}</td>
                            <td>{{ customer.country.name }}</td>
                            <td>{{ customer.date }}</td>
                            <td>{{ customer.company }}</td>
                            <td>{{ customer.status }}</td>
                            <td>{{ customer.activity }}</td>
                            <td>{{ customer.representative.name }}</td>
                            <td alignFrozen="right" pFrozenColumn [frozen]="balanceFrozen" [ngClass]="{ 'font-bold': balanceFrozen }">
                                {{ formatCurrency(customer.balance) }}
                            </td>
                        </tr>
                    </ng-template>
                </p-table>
            </div>
        </app-p-deferred-demo>
        <app-code [extFiles]="['Customer']"></app-code>`,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class FrozenColumnsDoc {
    private customerService = inject(CustomerService);
    private cd = inject(ChangeDetectorRef);

    balanceFrozen: boolean = false;

    customers!: Customer[];

    loadDemoData() {
        this.customerService.getCustomersMedium().then((data) => {
            this.customers = data;
            this.cd.markForCheck();
        });
    }

    formatCurrency(value: number) {
        return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    }
}
