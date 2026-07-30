import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class InvestmentsService {
  private portfolio = {
    totalValue: 84920.00,
    totalInvested: 72000.00,
    totalReturns: 12920.00,
    returnsPct: 17.94,
    assets: [
      {
        id: 'inv_gold_01',
        type: 'DIGITAL_GOLD',
        assetName: '24K 99.9% Pure Digital Gold (SafeGold)',
        investedAmount: 20000.00,
        currentValue: 24150.00,
        units: 3.42, // grams
        returnsPct: 20.75
      },
      {
        id: 'inv_mf_01',
        type: 'MUTUAL_FUND',
        assetName: 'Quant Active Direct Growth Fund',
        investedAmount: 35000.00,
        currentValue: 42100.00,
        units: 184.22,
        returnsPct: 20.28
      },
      {
        id: 'inv_fd_01',
        type: 'FIXED_DEPOSIT',
        assetName: 'PayFlow High-Yield FD (7.8% p.a.)',
        investedAmount: 17000.00,
        currentValue: 18670.00,
        units: 1,
        returnsPct: 9.82
      }
    ]
  };

  async getPortfolio(userId: string) {
    return { success: true, portfolio: this.portfolio };
  }

  async buyGold(userId: string, amount: number) {
    if (amount <= 0) throw new BadRequestException('Amount must be positive');
    const goldPricePerGram = 7050; // Live simulated price per gram
    const gramsPurchased = Math.round((amount / goldPricePerGram) * 1000) / 1000;

    const goldAsset = this.portfolio.assets.find(a => a.type === 'DIGITAL_GOLD');
    if (goldAsset) {
      goldAsset.investedAmount += amount;
      goldAsset.currentValue += amount;
      goldAsset.units += gramsPurchased;
    }

    this.portfolio.totalInvested += amount;
    this.portfolio.totalValue += amount;

    return {
      success: true,
      gramsPurchased,
      goldPricePerGram,
      message: `Successfully purchased ${gramsPurchased}g 24K Digital Gold for ₹${amount}`
    };
  }

  async startSip(userId: string, fundName: string, monthlyAmount: number, sipDate: number) {
    return {
      success: true,
      fundName,
      monthlyAmount,
      sipDate,
      message: `SIP of ₹${monthlyAmount}/month registered for ${fundName} on ${sipDate}th of every month.`
    };
  }
}
