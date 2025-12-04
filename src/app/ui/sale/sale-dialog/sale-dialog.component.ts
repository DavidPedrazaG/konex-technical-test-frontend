import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Medicine } from '../../../domain/models/medicine.model';

@Component({
  selector: 'app-sale-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './sale-dialog.component.html',
  styleUrls: ['./sale-dialog.component.scss']
})
export class SaleDialogComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() medicine: Medicine | null = null;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() confirm = new EventEmitter<number>();

  form: FormGroup;

  minQuantity = 1;
  maxQuantity = 1;

  constructor(
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    // Aquí no hacemos nada con medicine, ngOnChanges se encarga
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['medicine'] && this.medicine) {
      this.minQuantity = 1;
      this.maxQuantity = this.medicine.quantityInStock;

      const control = this.form.get('quantity');
      control?.clearValidators();
      control?.addValidators([
        Validators.required,
        Validators.min(this.minQuantity),
        Validators.max(this.maxQuantity)
      ]);
      control?.updateValueAndValidity();
    }
  }

  onShow(): void {
    if (this.medicine) {
      this.form.patchValue({
        quantity: 1
      });
    }
  }

  onHide(): void {
    this.visibleChange.emit(false);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const quantity = this.form.get('quantity')?.value;
    this.confirm.emit(quantity);
    this.onHide();
  }

  get total(): number {
    if (!this.medicine) return 0;
    const quantity = this.form.get('quantity')?.value || 0;
    return this.medicine.unitPrice * quantity;
  }
}