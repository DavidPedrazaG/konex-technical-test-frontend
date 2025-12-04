import { Medicine } from './medicine.model';

export interface Sale {
  id?: string;
  dateTime: string;
  medicine: Medicine;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  createdAt?: string;
}
