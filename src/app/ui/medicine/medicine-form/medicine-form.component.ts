import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Medicine } from '../../../domain/models/medicine.model';
import { MedicineService } from '../../../application/services/medicine.service';

@Component({
  selector: 'app-medicine-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './medicine-form.component.html',
  styleUrls: ['./medicine-form.component.scss']
})
export class MedicineFormComponent implements OnInit {
  form: FormGroup;
  loading = false;
  isEdit = false;
  medicineId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private medicineService: MedicineService
  ) {
    this.form = this.createForm();
  }

  ngOnInit(): void {
    this.medicineId = this.route.snapshot.paramMap.get('id');
    if (this.medicineId) {
      this.isEdit = true;
      this.loadMedicine();
    }
  }

  private createForm(): FormGroup {
    const today = new Date();
    const nextYear = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());

    return this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      factoryLaboratory: ['', [Validators.required, Validators.maxLength(100)]],
      dateManufactured: [today, [Validators.required]],
      expirationDate: [nextYear, [Validators.required]],
      quantityInStock: [0, [Validators.required, Validators.min(0)]],
      unitPrice: [0, [Validators.required, Validators.min(0.01)]]
    });
  }

  private loadMedicine(): void {
    if (!this.medicineId) return;

    this.loading = true;
    this.medicineService.getById(this.medicineId).subscribe({
      next: (medicine: Medicine) => {
        this.form.patchValue({
          ...medicine,
          dateManufactured: new Date(medicine.dateManufactured),
          expirationDate: new Date(medicine.expirationDate)
        });
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        if (typeof window !== 'undefined') {
          window.alert('Error al cargar el medicamento');
        } else {
          console.error('Error al cargar el medicamento');
        }
        this.router.navigate(['/medicines']);
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    const medicineData = this.form.value;

    const request = this.isEdit && this.medicineId
      ? this.medicineService.update(this.medicineId, medicineData)
      : this.medicineService.create(medicineData);

    request.subscribe({
      next: () => {
        window.alert(`Medicamento ${this.isEdit ? 'actualizado' : 'creado'} correctamente`);
        this.router.navigate(['/medicines']);
      },
      error: () => {
        this.loading = false;
        if (typeof window !== 'undefined') {
          window.alert(`Error al ${this.isEdit ? 'actualizar' : 'crear'} el medicamento`);
        } else {
          console.error(`Error al ${this.isEdit ? 'actualizar' : 'crear'} el medicamento`);
        }
      }
    });
  }
}