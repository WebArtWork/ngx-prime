import { Routes } from '@angular/router';
import { AccessibilityDemoComponent } from './accessibility/accessibilitydemo';
import { RTLDemoComponent } from './rtl/rtldemo';
import { AnimationsDemoComponent } from './animations/animationsdemo';
import { TemplateUpdateDemoComponent } from './templateupdate/templateupdatedemo.component';

export default [
    { path: '', redirectTo: 'accessibility', pathMatch: 'full' },
    { path: 'accessibility', component: AccessibilityDemoComponent },
    { path: 'animations', component: AnimationsDemoComponent },
    { path: 'templateupdate', component: TemplateUpdateDemoComponent },
    { path: 'rtl', component: RTLDemoComponent }
] satisfies Routes;
