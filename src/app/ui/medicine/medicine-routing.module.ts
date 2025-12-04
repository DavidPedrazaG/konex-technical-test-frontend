import { Routes } from "@angular/router";
import { MedicineListComponent } from "./medicine-list/medicine-list.component";
import { MedicineFormComponent } from "./medicine-form/medicine-form.component";

const routes: Routes = [
  { path: '', component: MedicineListComponent },
  { path: 'new', component: MedicineFormComponent },
  { path: 'edit/:id', component: MedicineFormComponent }
];

export default routes;