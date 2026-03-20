export interface BankEntry {
  id: number;
  date: string;
  type: number;
  typeName: string;
  paymentMethod: number;
  paymentMethodName: string;
  amount: number;
  description: string;
}

export interface CreateBankEntry {
  date: string;
  type: number;
  paymentMethod: number;
  amount: number;
  description: string;
}

export const ENTRY_TYPE = { Income: 0, Expense: 1 };
export const PAYMENT_METHOD = { Cash: 0, Bank: 1, Other: 2 };
