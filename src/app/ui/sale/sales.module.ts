import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SaleListComponent } from './sale-list/sale-list.component';
import { SaleDialogComponent } from './sale-dialog/sale-dialog.component';

const routes: Routes = [
  { path: '', component: SaleListComponent }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    SaleListComponent,
    SaleDialogComponent
  ]
})
export class SalesModule { }
