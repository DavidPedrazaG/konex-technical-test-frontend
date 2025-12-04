import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Medicine } from '../../../domain/models/medicine.model';
import { MedicineService } from '../../../application/services/medicine.service';
import { SaleService } from '../../../application/services/sale.service';
import { NotificationService } from '../../../application/services/notification.service';
import { SaleDialogComponent } from '../../sale/sale-dialog/sale-dialog.component';
import { Page } from '../../../domain/models/page.model';

@Component({
  selector: 'app-medicine-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SaleDialogComponent],
  templateUrl: './medicine-list.component.html',
  styleUrls: ['./medicine-list.component.scss']
})
export class MedicineListComponent implements OnInit {
  @ViewChild(SaleDialogComponent) saleDialog!: SaleDialogComponent;
  
  medicines: Medicine[] = [];
  loading = true;
  totalRecords = 0;
  rows = 10;
  first = 0;
  filters: any = {};
  selectedMedicine: Medicine | null = null;
  showDialog = false;

  constructor(
    private medicineService: MedicineService,
    private saleService: SaleService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  loadMedicines(): void {
    this.loading = true;
    
    this.medicineService.getAll().subscribe({
      next: (medicines) => {
        console.log('Medicines loaded:', medicines);
        this.medicines = medicines;
        this.totalRecords = medicines.length;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert('Error al cargar medicamentos');
      }
    });
  }


  onFilter(event: any): void {
    this.first = 0;
    this.loadMedicines();
  }

  sellMedicine(medicine: Medicine): void {
    this.selectedMedicine = medicine;
    this.showDialog = true;
  }

  onSaleConfirmed(quantity: number): void {
    if (!this.selectedMedicine) return;

    this.saleService.create(this.selectedMedicine.id!, quantity).subscribe({
      next: () => {
        if (typeof window !== 'undefined') {
          window.alert('Venta realizada correctamente');
        } else {
          console.log('Venta realizada correctamente');
        }
        this.showDialog = false;
        this.selectedMedicine = null;
        this.loadMedicines();
      },
      error: () => {
        if (typeof window !== 'undefined') {
          window.alert('Error al registrar la venta');
        } else {
          console.error('Error al registrar la venta');
        }
      }
    });
  }

  confirmDelete(medicine: Medicine): void {
    const ok = (typeof window !== 'undefined') ? confirm(`¿Está seguro de eliminar el medicamento ${medicine.name}?`) : false;
    if (ok) {
      this.deleteMedicine(medicine.id!);
    }
  }

  private deleteMedicine(id: string): void {
    this.medicineService.delete(id).subscribe({
      next: () => {
        if (typeof window !== 'undefined') {
          window.alert('Medicamento eliminado correctamente');
        } else {
          console.log('Medicamento eliminado correctamente');
        }
        this.loadMedicines();
      },
      error: () => {
        if (typeof window !== 'undefined') {
          window.alert('Error al eliminar el medicamento');
        } else {
          console.error('Error al eliminar el medicamento');
        }
      }
    });
  }
}