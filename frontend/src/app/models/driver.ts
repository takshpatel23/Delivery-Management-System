export interface Driver {
  id: number;
  name: string;
  phone: string;
  email: string;
  licenseNumber: string;
}

export interface CreateDriver {
  name: string;
  phone: string;
  email: string;
  licenseNumber: string;
}
