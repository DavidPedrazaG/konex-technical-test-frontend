import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Medicine } from '../../domain/models/medicine.model';
import { ApiService } from './api.service';
import { Page } from '../../domain/models/page.model';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {
  private readonly endpoint = 'medicines';

  constructor(private apiService: ApiService) { }

  getAll(page: number = 0, size: number = 10, filters?: any): Observable<Medicine[]> {
    const params = { page: page.toString(), size: size.toString(), ...filters };
    return this.apiService.get<Medicine[]>(`${this.endpoint}/get-all`, params);
  }


  getById(id: string): Observable<Medicine> {
    return this.apiService.get<Medicine>(`${this.endpoint}/${id}`);
  }

  create(medicine: Partial<Medicine>): Observable<Medicine> {
    return this.apiService.post<Medicine>(this.endpoint, medicine);
  }

  update(id: string, medicine: Partial<Medicine>): Observable<Medicine> {
    return this.apiService.put<Medicine>(this.endpoint, id, medicine);
  }

  delete(id: string): Observable<void> {
    return this.apiService.delete<void>(this.endpoint, id);
  }
}