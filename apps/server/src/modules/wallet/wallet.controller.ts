import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { WalletService } from './wallet.service';

@ApiTags('Wallet Management')
@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Get('balance')
  @ApiOperation({ summary: 'Get current wallet balance and reward coins' })
  async getBalance() {
    return this.walletService.getWalletDetails('usr_88392104921');
  }

  @Post('add-money')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Add funds to PayFlow wallet' })
  async addMoney(@Body() body: { amount: number; source: string }) {
    return this.walletService.addMoney('usr_88392104921', body.amount, body.source);
  }

  @Post('withdraw')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Transfer wallet funds to linked bank account' })
  async withdraw(@Body() body: { amount: number; bankAccountId: string }) {
    return this.walletService.withdrawToBank('usr_88392104921', body.amount, body.bankAccountId);
  }
}
