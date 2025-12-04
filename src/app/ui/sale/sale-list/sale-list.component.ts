import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Sale } from '../../../domain/models/sale.model';
import { SaleService } from '../../../application/services/sale.service';
import { Page } from '../../../domain/models/page.model';
import moment from 'moment';

@Component({
  selector: 'app-sale-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sale-list.component.html',
  styleUrls: ['./sale-list.component.scss']
})
export class SaleListComponent implements OnInit {
  sales: Sale[] = [];
  loading = true;
  totalRecords = 0;
  rows = 10;
  first = 0;
  startDate: Date | null = null;
  endDate: Date | null = null;

  constructor(
    private saleService: SaleService
  ) {}

  ngOnInit(): void {
    this.loadSales();
  }

  loadSales(event: any = {}): void {
    this.loading = true;
    const page = event.first / this.rows;
    
    const params: any = {
      page: page,
      size: this.rows,
      startDate: this.startDate ? moment(this.startDate).format('YYYY-MM-DD') : undefined,
      endDate: this.endDate ? moment(this.endDate).format('YYYY-MM-DD') : undefined
    };

    this.saleService.getAll(page, this.rows, params.startDate, params.endDate).subscribe({
      next: (page: Page<Sale>) => {
        this.sales = page.content;
        this.totalRecords = page.totalElements;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        if (typeof window !== 'undefined') {
          window.alert('Error al cargar las ventas');
        } else {
          console.error('Error al cargar las ventas');
        }
      }
    });
  }

  onDateFilter(): void {
    this.first = 0;
    this.loadSales();
  }

  clearFilters(): void {
    this.startDate = null;
    this.endDate = null;
    this.onDateFilter();
  }
}