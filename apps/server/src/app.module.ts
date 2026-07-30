import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { UpiModule } from './modules/upi/upi.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { WalletModule } from './modules/wallet/wallet.module';
import { BillsModule } from './modules/bills/bills.module';
import { InvestmentsModule } from './modules/investments/investments.module';
import { RewardsModule } from './modules/rewards/rewards.module';
import { AiModule } from './modules/ai/ai.module';
import { AdminModule } from './modules/admin/admin.module';

@Module({
  imports: [
    AuthModule,
    UpiModule,
    PaymentsModule,
    WalletModule,
    BillsModule,
    InvestmentsModule,
    RewardsModule,
    AiModule,
    AdminModule,
  ],
})
export class AppModule {}
