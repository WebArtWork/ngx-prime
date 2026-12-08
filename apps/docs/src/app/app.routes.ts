import { Routes } from '@angular/router';
import { MainComponent } from './layouts/main/main.component';
import { LandingComponent } from './pages/landing/landing.component';

export const routes: Routes = [
    { path: '', component: LandingComponent, pathMatch: 'full' },
    {
        path: '',
        component: MainComponent,
        children: []
    }
];
