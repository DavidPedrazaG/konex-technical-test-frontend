// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/medicines', pathMatch: 'full' },
  { path: 'medicines', loadChildren: () => import('./ui/medicine/medicines.module').then(m => m.MedicinesModule) },
  { path: 'sales', loadChildren: () => import('./ui/sale/sales.module').then(m => m.SalesModule) },
  { path: '**', redirectTo: '/medicines' }
];