export interface Customer {
  id: number;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
}

export interface CreateCustomer {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
}
