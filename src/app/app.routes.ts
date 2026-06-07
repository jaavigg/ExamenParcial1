import { Routes } from '@angular/router';
import { Menu } from './menu/menu';
import { Saludo } from './saludo/saludo';
import { Cronometro } from './cronometro/cronometro';

export const routes: Routes = [
    {path: '', component:Menu},
    {path: 'saludo', component:Saludo},
    {path: 'cronometro', component:Cronometro}
];
