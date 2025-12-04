export interface Medicine {
  id?: string;
  name: string;
  factoryLaboratory: string;
  dateManufactured: string;
  expirationDate: string;
  quantityInStock: number;
  unitPrice: number;
  createdAt?: string;
  updatedAt?: string;
}
