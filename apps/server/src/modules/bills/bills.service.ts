import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class BillsService {
  private bills = [
    {
      id: 'bill_001',
      category: 'ELECTRICITY',
      providerName: 'Tata Power Delhi',
      consumerNumber: '99812044',
      amount: 2450.00,
      dueDate: '2026-08-05',
      isPaid: false,
      autoPay: false
    },
    {
      id: 'bill_002',
      category: 'BROADBAND',
      providerName: 'Airtel Xstream Fiber',
      consumerNumber: '011-49210988',
      amount: 1179.00,
      dueDate: '2026-08-10',
      isPaid: false,
      autoPay: true
    },
    {
      id: 'bill_003',
      category: 'WATER',
      providerName: 'Delhi Jal Board',
      consumerNumber: 'DJB-88392',
      amount: 420.00,
      dueDate: '2026-08-12',
      isPaid: false,
      autoPay: false
    }
  ];

  private rechargePlans = [
    { id: 'plan_1', provider: 'Jio', price: 299, validity: '28 Days', data: '2 GB/day', description: 'Unlimited Voice Calls + 100 SMS/day' },
    { id: 'plan_2', provider: 'Jio', price: 749, validity: '84 Days', data: '2 GB/day', description: 'Unlimited 5G Data + JioTV' },
    { id: 'plan_3', provider: 'Airtel', price: 349, validity: '28 Days', data: '2.5 GB/day', description: 'Unlimited 5G + Wynk Music' },
    { id: 'plan_4', provider: 'Airtel', price: 999, validity: '84 Days', data: '3 GB/day', description: 'Disney+ Hotstar Subscription included' }
  ];

  async getPendingBills(userId: string) {
    return { success: true, bills: this.bills };
  }

  async getRechargePlans(provider: string) {
    const list = this.rechargePlans.filter(p => p.provider.toLowerCase() === provider.toLowerCase());
    return { success: true, plans: list.length ? list : this.rechargePlans };
  }

  async payBill(billId: string, mpin: string) {
    const bill = this.bills.find(b => b.id === billId);
    if (!bill) throw new BadRequestException('Bill record not found');
    bill.isPaid = true;
    return {
      success: true,
      message: `Bill of ₹${bill.amount} for ${bill.providerName} successfully paid!`,
      cashbackEarned: 25
    };
  }

  async toggleAutoPay(billId: string, enable: boolean) {
    const bill = this.bills.find(b => b.id === billId);
    if (!bill) throw new BadRequestException('Bill record not found');
    bill.autoPay = enable;
    return {
      success: true,
      autoPay: bill.autoPay,
      message: `AutoPay ${enable ? 'enabled' : 'disabled'} for ${bill.providerName}`
    };
  }
}
