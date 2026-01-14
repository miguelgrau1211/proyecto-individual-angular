import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Temperatura } from './temperatura/temperatura';
import { Viento } from './viento/viento';
import { Precipitaciones } from './precipitaciones/precipitaciones';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'temperatura', component: Temperatura },
    { path: 'viento', component: Viento },
    { path: 'precipitaciones', component: Precipitaciones },
    { path: '**', redirectTo: '' }
];
