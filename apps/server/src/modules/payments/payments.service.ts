import { Injectable, BadRequestException } from '@nestjs/common';
import { AiService } from '../ai/ai.service';

export interface PaymentPayload {
  senderUpi: string;
  receiverUpi: string;
  receiverName: string;
  amount: number;
  note?: string;
  mpin?: string;
  category?: 'TRANSFER' | 'MERCHANT' | 'RECHARGE' | 'BILL_PAYMENT' | 'INVESTMENT';
  deviceIp?: string;
}

@Injectable()
export class PaymentsService {
  constructor(private readonly aiService: AiService) {}

  private transactionsHistory = [
    {
      id: 'tx_8819201',
      referenceNo: 'PAYFLOW20260730018821',
      senderUpi: 'krish@payflow',
      senderName: 'Krish Sharma',
      receiverUpi: 'starbucks@merchant',
      receiverName: 'Starbucks Coffee',
      amount: 380.00,
      status: 'SUCCESS',
      category: 'MERCHANT',
      note: 'Morning Cappuccino',
      riskScore: 2,
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: 'tx_8819202',
      referenceNo: 'PAYFLOW20260730018822',
      senderUpi: 'ananya@payflow',
      senderName: 'Ananya Verma',
      receiverUpi: 'krish@payflow',
      receiverName: 'Krish Sharma',
      amount: 1500.00,
      status: 'SUCCESS',
      category: 'TRANSFER',
      note: 'Dinner bill split',
      riskScore: 4,
      createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 'tx_8819203',
      referenceNo: 'PAYFLOW20260730018823',
      senderUpi: 'krish@payflow',
      senderName: 'Krish Sharma',
      receiverUpi: 'tatapower@bill',
      receiverName: 'Tata Power Electricity',
      amount: 2450.00,
      status: 'SUCCESS',
      category: 'BILL_PAYMENT',
      note: 'Monthly Electricity Bill',
      riskScore: 1,
      createdAt: new Date(Date.now() - 172800000).toISOString()
    }
  ];

  async executePayment(payload: PaymentPayload) {
    if (!payload.amount || payload.amount <= 0) {
      throw new BadRequestException('Invalid payment amount');
    }

    // AI Fraud Risk Check
    const fraudEvaluation = await this.aiService.evaluateTransactionRisk({
      userId: 'usr_88392104921',
      amount: payload.amount,
      receiverUpi: payload.receiverUpi,
      ipAddress: payload.deviceIp || '127.0.0.1'
    });

    if (fraudEvaluation.riskLevel === 'HIGH') {
      throw new BadRequestException(`Payment blocked by PayFlow AI Fraud Sentinel: ${fraudEvaluation.reason}`);
    }

    const refNo = 'PAYFLOW' + Date.now() + Math.floor(1000 + Math.random() * 9000);
    const newTx = {
      id: 'tx_' + Math.floor(Math.random() * 1000000),
      referenceNo: refNo,
      senderUpi: payload.senderUpi,
      senderName: 'Krish Sharma',
      receiverUpi: payload.receiverUpi,
      receiverName: payload.receiverName,
      amount: payload.amount,
      status: 'SUCCESS',
      category: payload.category || 'TRANSFER',
      note: payload.note || 'UPI Direct Payment',
      riskScore: fraudEvaluation.riskScore,
      createdAt: new Date().toISOString()
    };

    this.transactionsHistory.unshift(newTx);

    return {
      success: true,
      transaction: newTx,
      cashbackEligible: payload.amount >= 100,
      rewardScratchCardId: payload.amount >= 100 ? `scratch_${Date.now()}` : null,
      message: `₹${payload.amount} successfully paid to ${payload.receiverName}`
    };
  }

  async generateQrCode(upiId: string, name: string, amount?: number, note?: string) {
    const upiString = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(name)}&am=${amount || ''}&cu=INR&tn=${encodeURIComponent(note || 'PayFlow AI Transaction')}`;
    return {
      success: true,
      upiString,
      upiId,
      name,
      amount: amount || 0,
      isDynamic: !!amount
    };
  }

  async parseQrPayload(qrString: string) {
    if (!qrString.startsWith('upi://pay')) {
      // Return structured fallback for non-standard string mock scans
      return {
        valid: true,
        upiId: 'merchant.pay@payflow',
        receiverName: 'PayFlow Verified Merchant',
        amount: 250.00,
        note: 'Quick QR Scan Payment'
      };
    }

    const url = new URL(qrString);
    const params = url.searchParams;
    return {
      valid: true,
      upiId: params.get('pa') || 'user@payflow',
      receiverName: params.get('pn') || 'PayFlow Contact',
      amount: parseFloat(params.get('am') || '0'),
      note: params.get('tn') || ''
    };
  }

  async getTransactions(search?: string, category?: string) {
    let list = [...this.transactionsHistory];
    if (category) {
      list = list.filter(t => t.category === category);
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(t => t.receiverName.toLowerCase().includes(q) || t.referenceNo.toLowerCase().includes(q) || t.receiverUpi.toLowerCase().includes(q));
    }
    return {
      success: true,
      transactions: list
    };
  }

  async splitBill(totalAmount: number, participantUpis: string[], note: string) {
    const splitCount = participantUpis.length + 1;
    const perPersonAmount = Math.round((totalAmount / splitCount) * 100) / 100;
    return {
      success: true,
      totalAmount,
      splitCount,
      perPersonAmount,
      requestsSentTo: participantUpis,
      message: `Split bill created for ₹${totalAmount}. ₹${perPersonAmount} collect request sent to ${participantUpis.length} contacts.`
    };
  }

  async generateReceiptData(txId: string) {
    const tx = this.transactionsHistory.find(t => t.id === txId || t.referenceNo === txId) || this.transactionsHistory[0];
    return {
      success: true,
      receipt: {
        title: 'PAYFLOW AI OFFICIAL UPI RECEIPT',
        referenceNo: tx.referenceNo,
        timestamp: tx.createdAt,
        status: tx.status,
        senderName: tx.senderName,
        senderUpi: tx.senderUpi,
        receiverName: tx.receiverName,
        receiverUpi: tx.receiverUpi,
        amount: tx.amount,
        currency: 'INR',
        npciApprovalRef: 'NPCI/' + Math.floor(1000000000 + Math.random() * 9000000000),
        bankRrNo: 'RRN' + Math.floor(100000000000 + Math.random() * 900000000000)
      }
    };
  }
}
