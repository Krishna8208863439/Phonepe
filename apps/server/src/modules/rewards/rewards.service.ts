import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class RewardsService {
  private cards = [
    {
      id: 'sc_001',
      title: 'UPI Payment Cashback Scratch Card',
      cashReward: 75,
      coinsReward: 50,
      isScratched: false,
      couponCode: 'PAYFLOW75',
      expiresAt: '2026-08-15'
    },
    {
      id: 'sc_002',
      title: 'Electricity Bill Reward Bonus',
      cashReward: 120,
      coinsReward: 100,
      isScratched: false,
      couponCode: 'TATAELECTRIC120',
      expiresAt: '2026-08-20'
    },
    {
      id: 'sc_003',
      title: 'Referral Milestone Unlocked',
      cashReward: 200,
      coinsReward: 250,
      isScratched: true,
      couponCode: 'REFER200',
      expiresAt: '2026-07-28'
    }
  ];

  async getRewards(userId: string) {
    return {
      success: true,
      scratchCards: this.cards,
      totalEarnedCashback: 1485.00,
      totalEarnedCoins: 2150
    };
  }

  async scratchCard(cardId: string) {
    const card = this.cards.find(c => c.id === cardId);
    if (!card) throw new BadRequestException('Card not found');
    card.isScratched = true;
    return {
      success: true,
      card,
      message: `🎉 Congratulations! You won ₹${card.cashReward} cashback + ${card.coinsReward} PayFlow Coins!`
    };
  }

  async claimDailyReward(userId: string) {
    return {
      success: true,
      claimedCoins: 25,
      streakCount: 5,
      message: 'Daily reward streak claimed! +25 PayFlow Coins added.'
    };
  }
}
