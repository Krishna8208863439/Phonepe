export const mockBanks = [
  { bankName: 'PayFlow Partner Bank (HDFC)', code: 'HDFC', ifscPrefix: 'HDFC0001024', logoUrl: '/banks/hdfc.png' },
  { bankName: 'PayFlow Partner Bank (ICICI)', code: 'ICIC', ifscPrefix: 'ICIC0000889', logoUrl: '/banks/icici.png' },
  { bankName: 'PayFlow Partner Bank (Axis)', code: 'UTIB', ifscPrefix: 'UTIB0002100', logoUrl: '/banks/axis.png' },
  { bankName: 'PayFlow Partner Bank (SBI)', code: 'SBIN', ifscPrefix: 'SBIN0004512', logoUrl: '/banks/sbi.png' }
];

export const mockUsers = [
  {
    fullName: 'Krish Sharma',
    email: 'krish@payflow.ai',
    phone: '+91 9876543210',
    kycStatus: 'VERIFIED',
    panNumber: 'ABCDE1234F',
    aadhaarLastFour: '4589',
    walletBalance: 24500.50,
    rewardCoins: 480,
    upiHandle: 'krish@payflow'
  },
  {
    fullName: 'Ananya Verma',
    email: 'ananya@payflow.ai',
    phone: '+91 9812345678',
    kycStatus: 'VERIFIED',
    panNumber: 'PQRSW9876K',
    aadhaarLastFour: '1122',
    walletBalance: 12800.00,
    rewardCoins: 210,
    upiHandle: 'ananya@payflow'
  }
];

export const mockTransactions = [
  {
    referenceNo: 'PAYFLOW20260730018821',
    senderName: 'Krish Sharma',
    receiverName: 'Starbucks Coffee',
    amount: 380.00,
    status: 'SUCCESS',
    category: 'MERCHANT',
    note: 'Morning Cappuccino',
    riskScore: 2
  },
  {
    referenceNo: 'PAYFLOW20260730018822',
    senderName: 'Ananya Verma',
    receiverName: 'Krish Sharma',
    amount: 1500.00,
    status: 'SUCCESS',
    category: 'TRANSFER',
    note: 'Dinner bill split',
    riskScore: 4
  },
  {
    referenceNo: 'PAYFLOW20260730018823',
    senderName: 'Krish Sharma',
    receiverName: 'Tata Power Electricity',
    amount: 2450.00,
    status: 'SUCCESS',
    category: 'BILL_PAYMENT',
    note: 'Monthly Electricity Bill',
    riskScore: 1
  }
];
