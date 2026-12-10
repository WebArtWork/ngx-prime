import { Routes } from '@angular/router';
import { MainComponent } from './layouts/main/main.component';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/landing/landing.component').then((m) => m.LandingComponent), pathMatch: 'full' },
    {
        path: '',
        component: MainComponent,
        children: [
            { path: 'accessibility', redirectTo: 'guides/accessibility', pathMatch: 'full' },
            { path: 'theming', redirectTo: 'theming/styled', pathMatch: 'full' },
            { path: 'autocomplete', loadChildren: () => import('@/app/pages/autocomplete/routes') },
            {
                path: 'installation',
                loadChildren: () => import('@/app/pages/installation/routes')
            },
            {
                path: 'configuration',
                loadChildren: () => import('@/app/pages/configuration/routes')
            },
            { path: 'playground', loadChildren: () => import('@/app/pages/playground/routes') },
            {
                path: 'theming',
                loadChildren: () => import('@/app/pages/theming/routes')
            },
            { path: 'icons', loadChildren: () => import('@/app/pages/icons/routes') },
            {
                path: 'customicons',
                loadChildren: () => import('@/app/pages/customicons/routes')
            },
            { path: 'passthrough', loadChildren: () => import('@/app/pages/passthrough/routes') },
            { path: 'accordion', loadChildren: () => import('@/app/pages/accordion/routes') },
            { path: 'avatar', loadChildren: () => import('@/app/pages/avatar/routes') },
            { path: 'blockui', loadChildren: () => import('@/app/pages/blockui/routes') },
            { path: 'badge', loadChildren: () => import('@/app/pages/badge/routes') },
            { path: 'breadcrumb', loadChildren: () => import('@/app/pages/breadcrumb/routes') },
            { path: 'button', loadChildren: () => import('@/app/pages/button/routes') },
            {
                path: 'datepicker',
                loadChildren: () => import('@/app/pages/datepicker/routes')
            },
            { path: 'card', loadChildren: () => import('@/app/pages/card/routes') },
            {
                path: 'cascadeselect',
                loadChildren: () => import('@/app/pages/cascadeselect/routes')
            },
            { path: 'carousel', loadChildren: () => import('@/app/pages/carousel/routes') },
            { path: 'chart', loadChildren: () => import('@/app/pages/chart/routes') },
            { path: 'checkbox', loadChildren: () => import('@/app/pages/checkbox/routes') },
            { path: 'chip', loadChildren: () => import('@/app/pages/chip/routes') },
            {
                path: 'colorpicker',
                loadChildren: () => import('@/app/pages/colorpicker/routes')
            },
            {
                path: 'confirmdialog',
                loadChildren: () => import('@/app/pages/confirmdialog/routes')
            },
            {
                path: 'confirmpopup',
                loadChildren: () => import('@/app/pages/confirmpopup/routes')
            },
            {
                path: 'contextmenu',
                loadChildren: () => import('@/app/pages/contextmenu/routes')
            },
            { path: 'contribution', loadChildren: () => import('@/app/pages/contribution/routes') },
            {
                path: 'dataview',
                loadChildren: () => import('@/app/pages/dataview/routes')
            },
            { path: 'dialog', loadChildren: () => import('@/app/pages/dialog/routes') },
            { path: 'dock', loadChildren: () => import('@/app/pages/dock/routes') },
            { path: 'divider', loadChildren: () => import('@/app/pages/divider/routes') },
            {
                path: 'dynamicdialog',
                loadChildren: () => import('@/app/pages/dynamicdialog/routes')
            },
            {
                path: 'dragdrop',
                loadChildren: () => import('@/app/pages/dragdrop/routes')
            },
            { path: 'select', loadChildren: () => import('@/app/pages/select/routes') },
            {
                path: 'iconfield',
                loadChildren: () => import('@/app/pages/iconfield/routes')
            },
            {
                path: 'iftalabel',
                loadChildren: () => import('@/app/pages/iftalabel/routes')
            },
            { path: 'editor', loadChildren: () => import('@/app/pages/editor/routes') },
            {
                path: 'floatlabel',
                loadChildren: () => import('@/app/pages/floatlabel/routes')
            },
            {
                path: 'fieldset',
                loadChildren: () => import('@/app/pages/fieldset/routes')
            },
            {
                path: 'fileupload',
                loadChildren: () => import('@/app/pages/fileupload/routes')
            },
            {
                path: 'filterservice',
                loadChildren: () => import('@/app/pages/filterservice/routes')
            },
            {
                path: 'focustrap',
                loadChildren: () => import('@/app/pages/focustrap/routes')
            },
            {
                path: 'galleria',
                loadChildren: () => import('@/app/pages/galleria/routes')
            },
            { path: 'image', loadChildren: () => import('@/app/pages/image/routes') },
            { path: 'imagecompare', loadChildren: () => import('@/app/pages/imagecompare/routes') },
            { path: 'inplace', loadChildren: () => import('@/app/pages/inplace/routes') },
            { path: 'fluid', loadChildren: () => import('@/app/pages/fluid/routes') },
            {
                path: 'metergroup',
                loadChildren: () => import('@/app/pages/metergroup/routes')
            },
            {
                path: 'inputmask',
                loadChildren: () => import('@/app/pages/inputmask/routes')
            },
            {
                path: 'inputnumber',
                loadChildren: () => import('@/app/pages/inputnumber/routes')
            },
            {
                path: 'inputotp',
                loadChildren: () => import('@/app/pages/inputotp/routes')
            },
            {
                path: 'toggleswitch',
                loadChildren: () => import('@/app/pages/toggleswitch/routes')
            },
            {
                path: 'inputtext',
                loadChildren: () => import('@/app/pages/inputtext/routes')
            },
            {
                path: 'inputgroup',
                loadChildren: () => import('@/app/pages/inputgroup/routes')
            },
            {
                path: 'textarea',
                loadChildren: () => import('@/app/pages/textarea/routes')
            },
            { path: 'knob', loadChildren: () => import('@/app/pages/knob/routes') },
            {
                path: 'keyfilter',
                loadChildren: () => import('@/app/pages/keyfilter/routes')
            },
            { path: 'listbox', loadChildren: () => import('@/app/pages/listbox/routes') },
            {
                path: 'megamenu',
                loadChildren: () => import('@/app/pages/megamenu/routes')
            },
            { path: 'menu', loadChildren: () => import('@/app/pages/menu/routes') },
            { path: 'menubar', loadChildren: () => import('@/app/pages/menubar/routes') },
            { path: 'message', loadChildren: () => import('@/app/pages/message/routes') },
            {
                path: 'multiselect',
                loadChildren: () => import('@/app/pages/multiselect/routes')
            },
            {
                path: 'orderlist',
                loadChildren: () => import('@/app/pages/orderlist/routes')
            },
            {
                path: 'organizationchart',
                loadChildren: () => import('@/app/pages/organizationchart/routes')
            },
            { path: 'popover', loadChildren: () => import('@/app/pages/popover/routes') },
            {
                path: 'paginator',
                loadChildren: () => import('@/app/pages/paginator/routes')
            },
            { path: 'panel', loadChildren: () => import('@/app/pages/panel/routes') },
            {
                path: 'panelmenu',
                loadChildren: () => import('@/app/pages/panelmenu/routes')
            },
            {
                path: 'password',
                loadChildren: () => import('@/app/pages/password/routes')
            },
            {
                path: 'picklist',
                loadChildren: () => import('@/app/pages/picklist/routes')
            },
            {
                path: 'progressbar',
                loadChildren: () => import('@/app/pages/progressbar/routes')
            },
            {
                path: 'progressspinner',
                loadChildren: () => import('@/app/pages/progressspinner/routes')
            },
            {
                path: 'radiobutton',
                loadChildren: () => import('@/app/pages/radiobutton/routes')
            },
            { path: 'rating', loadChildren: () => import('@/app/pages/rating/routes') },
            { path: 'ripple', loadChildren: () => import('@/app/pages/ripple/routes') },
            {
                path: 'scrollpanel',
                loadChildren: () => import('@/app/pages/scrollpanel/routes')
            },
            {
                path: 'scrolltop',
                loadChildren: () => import('@/app/pages/scrolltop/routes')
            },
            {
                path: 'selectbutton',
                loadChildren: () => import('@/app/pages/selectbutton/routes')
            },
            { path: 'drawer', loadChildren: () => import('@/app/pages/drawer/routes') },
            {
                path: 'skeleton',
                loadChildren: () => import('@/app/pages/skeleton/routes')
            },
            { path: 'slider', loadChildren: () => import('@/app/pages/slider/routes') },
            {
                path: 'speeddial',
                loadChildren: () => import('@/app/pages/speeddial/routes')
            },
            {
                path: 'splitbutton',
                loadChildren: () => import('@/app/pages/splitbutton/routes')
            },
            {
                path: 'splitter',
                loadChildren: () => import('@/app/pages/splitter/routes')
            },
            { path: 'stepper', loadChildren: () => import('@/app/pages/stepper/routes') },
            {
                path: 'styleclass',
                loadChildren: () => import('@/app/pages/styleclass/routes')
            },
            { path: 'tag', loadChildren: () => import('@/app/pages/tag/routes') },
            { path: 'table', loadChildren: () => import('@/app/pages/table/routes') },
            { path: 'tabs', loadChildren: () => import('@/app/pages/tabs/routes') },
            {
                path: 'tailwind',
                loadChildren: () => import('@/app/pages/tailwind/routes')
            },
            {
                path: 'terminal',
                loadChildren: () => import('@/app/pages/terminal/routes')
            },
            {
                path: 'tieredmenu',
                loadChildren: () => import('@/app/pages/tieredmenu/routes')
            },
            {
                path: 'timeline',
                loadChildren: () => import('@/app/pages/timeline/routes')
            },
            { path: 'toast', loadChildren: () => import('@/app/pages/toast/routes') },
            {
                path: 'togglebutton',
                loadChildren: () => import('@/app/pages/togglebutton/routes')
            },
            { path: 'toolbar', loadChildren: () => import('@/app/pages/toolbar/routes') },
            { path: 'tooltip', loadChildren: () => import('@/app/pages/tooltip/routes') },
            { path: 'tree', loadChildren: () => import('@/app/pages/tree/routes') },
            {
                path: 'treeselect',
                loadChildren: () => import('@/app/pages/treeselect/routes')
            },
            {
                path: 'treetable',
                loadChildren: () => import('@/app/pages/treetable/routes')
            },
            {
                path: 'virtualscroller',
                loadChildren: () => import('@/app/pages/scroller/routes')
            },
            { path: 'autofocus', loadChildren: () => import('@/app/pages/autofocus/routes') },
            { path: 'overlay', loadChildren: () => import('@/app/pages/overlay/routes') },
            {
                path: 'animateonscroll',
                loadChildren: () => import('@/app/pages/animateonscroll/routes')
            },
            {
                path: 'classnames',
                loadChildren: () => import('@/app/pages/classnames/routes')
            },
            {
                path: 'bind',
                loadChildren: () => import('@/app/pages/bind/routes')
            },
            { path: 'templates', loadComponent: () => import('@/app/pages/templates/templates.component').then((m) => m.TemplatesComponent) },
            { path: 'guides', loadChildren: () => import('@/app/pages/guides/routes') },
            { path: 'llms', loadChildren: () => import('@/app/pages/llms/routes') },
            { path: 'mcp', loadChildren: () => import('@/app/pages/mcp/routes') }
        ]
    },
    { path: 'notfound', loadChildren: () => import('@/app/pages/notfound/routes') },
    { path: '**', redirectTo: '/notfound' }
];
