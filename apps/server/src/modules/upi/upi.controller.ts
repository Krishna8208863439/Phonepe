import { Controller, Get, Post, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { UpiService } from './upi.service';

@ApiTags('UPI & Bank Accounts')
@Controller('upi')
export class UpiController {
  constructor(private readonly upiService: UpiService) {}

  @Get('accounts')
  @ApiOperation({ summary: 'List all linked bank accounts and UPI IDs' })
  async getAccounts() {
    return this.upiService.getLinkedAccounts('usr_88392104921');
  }

  @Post('create-id')
  @ApiOperation({ summary: 'Create custom Virtual Payment Address (VPA)' })
  async createUpiId(@Body() body: { accountId: string; customHandle: string }) {
    return this.upiService.createUpiId('usr_88392104921', body.accountId, body.customHandle);
  }

  @Post('set-mpin')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Set or Reset UPI MPIN' })
  async setUpiPin(@Body() body: { accountId: string; debitCardLast6: string; expiry: string; newMpin: string }) {
    return this.upiService.setUpiPin('usr_88392104921', body.accountId, body.debitCardLast6, body.expiry, body.newMpin);
  }

  @Post('upi-lite')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Enable/Disable or Top-up UPI Lite Wallet' })
  async toggleUpiLite(@Body() body: { accountId: string; enable: boolean; topupAmount: number }) {
    return this.upiService.toggleUpiLite(body.accountId, body.enable, body.topupAmount);
  }

  @Get('collect-requests')
  @ApiOperation({ summary: 'Fetch pending UPI payment collect requests' })
  async getCollectRequests() {
    return this.upiService.getCollectRequests();
  }

  @Post('collect-action')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Approve or Decline a UPI Collect Request' })
  async handleCollectAction(@Body() body: { requestId: string; action: 'APPROVE' | 'DECLINE'; mpin?: string }) {
    return this.upiService.handleCollectAction(body.requestId, body.action, body.mpin);
  }
}
