import { AccessibilityDoc } from '@/app/pages/chart/doc/accessibility-doc';
import { BasicDoc } from '@/app/pages/chart/doc/basic-doc';
import { ChartjsDoc } from '@/app/pages/chart/doc/chartjs-doc';
import { ComboDoc } from '@/app/pages/chart/doc/combo-doc';
import { DoughnutDoc } from '@/app/pages/chart/doc/doughnut-doc';
import { HorizontalBarDoc } from '@/app/pages/chart/doc/horizontalbar-doc';
import { ImportDoc } from '@/app/pages/chart/doc/import-doc';
import { LineDoc } from '@/app/pages/chart/doc/line-doc';
import { LineStyleDoc } from '@/app/pages/chart/doc/linestyle-doc';
import { MultiAxisDoc } from '@/app/pages/chart/doc/multiaxis-doc';
import { PieDoc } from '@/app/pages/chart/doc/pie-doc';
import { PolarAreaDoc } from '@/app/pages/chart/doc/polararea-doc';
import { RadarDoc } from '@/app/pages/chart/doc/radar-doc';
import { StackedBarDoc } from '@/app/pages/chart/doc/stackedbar-doc';
import { VerticalBarDoc } from '@/app/pages/chart/doc/verticalbar-doc';
import { Component } from '@angular/core';
import { AppDoc } from '@/app/shared/doc/app.doc';
import { PTComponent } from '@/app/pages/chart/doc/pt/PTComponent';
@Component({
    standalone: true,
    imports: [AppDoc],
    template: `
        <app-doc
            docTitle="Angular Chart Component"
            header="Charts"
            description="Chart components are based on Charts.js 3.3.2+, an open source HTML5 based charting library."
            [docs]="docs"
            [apiDocs]="['Chart']"
            themeDocs="chart"
            [ptDocs]="ptComponent"
        ></app-doc>
    `
})
export class ChartDemo {
    ptComponent = PTComponent;

    docs = [
        {
            id: 'import',
            label: 'Import',
            component: ImportDoc
        },
        {
            id: 'chartjs',
            label: 'Chart.js',
            component: ChartjsDoc
        },
        {
            id: 'basic',
            label: 'Basic',
            component: BasicDoc
        },
        {
            id: 'pie',
            label: 'Pie',
            component: PieDoc
        },
        {
            id: 'doughnut',
            label: 'Doughnut',
            component: DoughnutDoc
        },
        {
            id: 'verticalbar',
            label: 'Vertical Bar',
            component: VerticalBarDoc
        },
        {
            id: 'horizontalbar',
            label: 'Horizontal Bar',
            component: HorizontalBarDoc
        },
        {
            id: 'stackedbar',
            label: 'Stacked Bar',
            component: StackedBarDoc
        },
        {
            id: 'line',
            label: 'Line',
            component: LineDoc
        },
        {
            id: 'multiaxis',
            label: 'MultiAxis',
            component: MultiAxisDoc
        },
        {
            id: 'linestyles',
            label: 'Line Styles',
            component: LineStyleDoc
        },
        {
            id: 'polararea',
            label: 'Polar Area',
            component: PolarAreaDoc
        },
        {
            id: 'Radar',
            label: 'Radar',
            component: RadarDoc
        },
        {
            id: 'combo',
            label: 'Combo',
            component: ComboDoc
        },
        {
            id: 'accessibility',
            label: 'Accessibility',
            component: AccessibilityDoc
        }
    ];
}
