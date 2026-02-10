import { Routes } from '@angular/router';
import { Ejercicio1 } from './ejercicio1/ejercicio1';
import { Ejercicio2 } from './ejercicio2/ejercicio2';

export const routes: Routes = [
    {path: 'ejercicio1', component: Ejercicio1},
    {path: 'ejercicio2', component: Ejercicio2}
];
