export interface IAuditLog {
  id?: string;
  userId: string;
  action: string;
  ipAddress: string;
  deviceInfo: string;
  payload: Record<string, any>;
  timestamp: Date;
}

export interface IFraudAlert {
  id?: string;
  userId: string;
  transactionId?: string;
  riskScore: number;
  flagReason: string;
  ipAddress: string;
  geoLat?: number;
  geoLng?: number;
  status: 'PENDING' | 'DISMISSED' | 'BLOCKED';
  createdAt: Date;
}

export interface INotificationLog {
  id?: string;
  userId: string;
  title: string;
  body: string;
  type: 'PAYMENT' | 'SECURITY' | 'OFFER' | 'REWARD';
  channel: 'PUSH' | 'SMS' | 'EMAIL';
  read: boolean;
  sentAt: Date;
}
