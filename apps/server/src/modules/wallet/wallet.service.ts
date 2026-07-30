import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class WalletService {
  private walletData = {
    userId: 'usr_88392104921',
    balance: 24500.50,
    rewardCoins: 480,
    currency: 'INR',
    isLocked: false
  };

  async getWalletDetails(userId: string) {
    return {
      success: true,
      wallet: this.walletData
    };
  }

  async addMoney(userId: string, amount: number, source: string) {
    if (amount <= 0) throw new BadRequestException('Amount must be greater than zero');
    this.walletData.balance += amount;
    return {
      success: true,
      newBalance: this.walletData.balance,
      message: `₹${amount} added to wallet successfully via ${source}`
    };
  }

  async withdrawToBank(userId: string, amount: number, bankAccountId: string) {
    if (amount > this.walletData.balance) {
      throw new BadRequestException('Insufficient wallet balance');
    }
    this.walletData.balance -= amount;
    return {
      success: true,
      newBalance: this.walletData.balance,
      message: `₹${amount} withdrawn to bank account successfully`
    };
  }
}
