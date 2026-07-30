import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminService {
  async getDashboardOverview() {
    return {
      success: true,
      metrics: {
        totalUsers: 1489200,
        activeUsersToday: 324100,
        dailyTransactionVolume: 42890150.00,
        dailyTransactionCount: 94820,
        successRatePct: 99.84,
        averageLatencyMs: 142,
        settlementBatchStatus: 'COMPLETED_T+0'
      },
      bankStatus: [
        { bank: 'HDFC Bank', status: 'HEALTHY', successRate: '99.9%', latency: '110ms' },
        { bank: 'ICICI Bank', status: 'HEALTHY', successRate: '99.8%', latency: '125ms' },
        { bank: 'State Bank of India', status: 'DEGRADED', successRate: '96.2%', latency: '380ms' },
        { bank: 'Axis Bank', status: 'HEALTHY', successRate: '99.7%', latency: '130ms' }
      ],
      fraudAlerts: [
        { id: 'fa_101', user: 'User #88192', riskScore: 94, reason: 'Rapid multi-location attempt', status: 'BLOCKED', time: '10 mins ago' },
        { id: 'fa_102', user: 'User #99410', riskScore: 82, reason: 'High velocity wallet topup', status: 'PENDING_REVIEW', time: '25 mins ago' }
      ],
      recentDisputes: [
        { id: 'disp_001', txRef: 'PAYFLOW20260730018821', amount: 380, reason: 'Amount deducted but merchant pending', status: 'IN_REVIEW' },
        { id: 'disp_002', txRef: 'PAYFLOW20260729009182', amount: 1200, reason: 'Unauthorized transaction report', status: 'RESOLVED' }
      ]
    };
  }

  async resolveDispute(disputeId: string, resolution: 'REFUND_USER' | 'REJECT_DISPUTE', note: string) {
    return {
      success: true,
      disputeId,
      status: resolution === 'REFUND_USER' ? 'RESOLVED_REFUNDED' : 'RESOLVED_REJECTED',
      note,
      message: `Dispute ${disputeId} processed. Outcome: ${resolution}`
    };
  }
}
