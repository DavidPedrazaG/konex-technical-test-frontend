import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Sale } from '../../domain/models/sale.model';
import { ApiService } from './api.service';
import { Page } from '../../domain/models/page.model';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private readonly endpoint = 'sales';

  constructor(private apiService: ApiService) { }

  getAll(page: number = 0, size: number = 10, startDate?: string, endDate?: string): Observable<Page<Sale>> {
    const params: any = { page: page.toString(), size: size.toString() };
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    
    return this.apiService.get<Page<Sale>>(`${this.endpoint}/get-all`);
  }

  create(medicineId: string, quantity: number): Observable<Sale> {
    return this.apiService.post<Sale>(this.endpoint, { medicineId, quantity });
  }

  getById(id: string): Observable<Sale> {
    return this.apiService.get<Sale>(`${this.endpoint}/${id}`);
  }
}