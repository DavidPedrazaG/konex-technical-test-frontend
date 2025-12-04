import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import routes from './medicine-routing.module';
import { MedicineListComponent } from './medicine-list/medicine-list.component';
import { MedicineFormComponent } from './medicine-form/medicine-form.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    MedicineListComponent,
    MedicineFormComponent
  ]
})
export class MedicinesModule { }
