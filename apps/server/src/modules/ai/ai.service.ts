import { Injectable } from '@nestjs/common';

export interface FraudCheckPayload {
  userId: string;
  amount: number;
  receiverUpi: string;
  ipAddress: string;
}

@Injectable()
export class AiService {
  async evaluateTransactionRisk(payload: FraudCheckPayload) {
    let riskScore = 2; // Base safe score out of 100
    let reason = 'Transaction pattern normal';

    if (payload.amount > 50000) {
      riskScore += 25;
      reason = 'High-value transaction threshold reached';
    }
    if (payload.receiverUpi.includes('unknown') || payload.receiverUpi.includes('temp')) {
      riskScore += 45;
      reason = 'Suspicious or newly created recipient address';
    }
    if (payload.amount > 100000) {
      riskScore = 92;
      reason = 'Velocity and limit breach anomaly';
    }

    const riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' = riskScore > 75 ? 'HIGH' : riskScore > 35 ? 'MEDIUM' : 'LOW';

    return {
      riskScore,
      riskLevel,
      reason,
      recommendation: riskLevel === 'HIGH' ? 'BLOCK' : riskLevel === 'MEDIUM' ? 'REQUIRE_2FA' : 'ALLOW'
    };
  }

  async parseVoiceCommand(transcript: string) {
    const text = transcript.toLowerCase();
    
    // Pattern match amount
    const amountMatch = text.match(/(\d+)/);
    const amount = amountMatch ? parseFloat(amountMatch[0]) : 0;

    if (text.includes('send') || text.includes('pay') || text.includes('transfer')) {
      let recipient = 'Contact';
      if (text.includes('ananya')) recipient = 'Ananya Verma';
      if (text.includes('starbucks') || text.includes('coffee')) recipient = 'Starbucks Coffee';
      if (text.includes('electricity') || text.includes('power')) recipient = 'Tata Power Electricity';

      return {
        action: 'PAYMENT_INTENT',
        confidence: 0.96,
        intent: {
          recipientName: recipient,
          amount: amount || 500,
          note: 'Voice Command Payment'
        },
        speechFeedback: `Understood! Proceeding to pay ₹${amount || 500} to ${recipient}. Please verify with MPIN.`
      };
    }

    if (text.includes('balance') || text.includes('check wallet')) {
      return {
        action: 'CHECK_BALANCE',
        confidence: 0.98,
        speechFeedback: 'Your current PayFlow Wallet balance is ₹24,500.50.'
      };
    }

    return {
      action: 'GENERAL_QUERY',
      confidence: 0.70,
      speechFeedback: 'I heard you! How can I assist with your PayFlow UPI payments today?'
    };
  }

  async getSpendingAnalytics(userId: string) {
    return {
      success: true,
      monthlyTotal: 28430.00,
      monthlyBudget: 35000.00,
      budgetUsedPct: 81.2,
      categoryBreakdown: [
        { category: 'Shopping & Dining', amount: 9800.00, color: '#6366F1' },
        { category: 'Bills & Utilities', amount: 8450.00, color: '#10B981' },
        { category: 'Transfers to Friends', amount: 6200.00, color: '#F59E0B' },
        { category: 'Investments & SIP', amount: 3980.00, color: '#EC4899' }
      ],
      aiTips: [
        '💡 You saved ₹1,200 on electricity bill auto-pay this month!',
        '📈 Digital Gold returned +20.75% this quarter. Consider topping up by ₹1,000.',
        '⚠️ You spent 15% more on dining out compared to last month.'
      ]
    };
  }
}
