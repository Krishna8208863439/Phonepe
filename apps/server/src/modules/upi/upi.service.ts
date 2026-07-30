import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class UpiService {
  private userAccounts = [
    {
      id: 'acc_hdfc_9981',
      bankName: 'HDFC Bank',
      accountNumber: '•••• •••• 4892',
      ifscCode: 'HDFC0001024',
      accountType: 'SAVINGS',
      isPrimary: true,
      upiIds: ['krish@payflow', '9876543210@payflow'],
      upiPinSet: true,
      liteEnabled: true,
      liteBalance: 1200.00
    },
    {
      id: 'acc_icici_1120',
      bankName: 'ICICI Bank',
      accountNumber: '•••• •••• 7712',
      ifscCode: 'ICIC0000889',
      accountType: 'CURRENT',
      isPrimary: false,
      upiIds: ['krish.biz@payflow'],
      upiPinSet: true,
      liteEnabled: false,
      liteBalance: 0.00
    }
  ];

  private collectRequests = [
    {
      id: 'req_col_001',
      requesterName: 'Starbucks Coffee',
      requesterUpi: 'starbucks@merchant',
      amount: 450.00,
      note: 'Order #3391',
      status: 'PENDING',
      createdAt: new Date().toISOString()
    }
  ];

  async getLinkedAccounts(userId: string) {
    return {
      success: true,
      accounts: this.userAccounts
    };
  }

  async createUpiId(userId: string, accountId: string, customHandle: string) {
    const fullHandle = customHandle.includes('@') ? customHandle : `${customHandle}@payflow`;
    const acc = this.userAccounts.find(a => a.id === accountId);
    if (!acc) throw new BadRequestException('Bank account not found');
    acc.upiIds.push(fullHandle);
    return {
      success: true,
      upiId: fullHandle,
      message: `UPI ID ${fullHandle} created successfully`
    };
  }

  async setUpiPin(userId: string, accountId: string, debitCardLast6: string, expiry: string, newMpin: string) {
    const acc = this.userAccounts.find(a => a.id === accountId);
    if (!acc) throw new BadRequestException('Bank account not found');
    acc.upiPinSet = true;
    return {
      success: true,
      message: 'UPI MPIN updated successfully'
    };
  }

  async verifyMpin(upiId: string, mpin: string) {
    if (mpin !== '1234' && mpin !== '123456') {
      return { valid: false, message: 'Incorrect MPIN' };
    }
    return { valid: true };
  }

  async toggleUpiLite(accountId: string, enable: boolean, topupAmount: number) {
    const acc = this.userAccounts.find(a => a.id === accountId);
    if (!acc) throw new BadRequestException('Account not found');
    acc.liteEnabled = enable;
    if (enable && topupAmount > 0) {
      acc.liteBalance += topupAmount;
    }
    return {
      success: true,
      liteEnabled: acc.liteEnabled,
      liteBalance: acc.liteBalance,
      message: `UPI Lite updated. Balance: ₹${acc.liteBalance}`
    };
  }

  async getCollectRequests() {
    return { success: true, requests: this.collectRequests };
  }

  async handleCollectAction(requestId: string, action: 'APPROVE' | 'DECLINE', mpin?: string) {
    const req = this.collectRequests.find(r => r.id === requestId);
    if (!req) throw new BadRequestException('Collect request not found');
    if (action === 'APPROVE' && (!mpin || (mpin !== '1234' && mpin !== '123456'))) {
      throw new BadRequestException('Invalid MPIN');
    }
    req.status = action === 'APPROVE' ? 'APPROVED' : 'DECLINED';
    return {
      success: true,
      status: req.status,
      message: `Collect request from ${req.requesterName} ${req.status.toLowerCase()}`
    };
  }
}
