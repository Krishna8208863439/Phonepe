import { Controller, Get, Post, Body, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { BillsService } from './bills.service';

@ApiTags('Recharges & Bill Payments')
@Controller('bills')
export class BillsController {
  constructor(private readonly billsService: BillsService) {}

  @Get('pending')
  @ApiOperation({ summary: 'Fetch all pending utility & credit card bills' })
  async getPendingBills() {
    return this.billsService.getPendingBills('usr_88392104921');
  }

  @Get('recharge-plans')
  @ApiOperation({ summary: 'Get mobile recharge plans catalog' })
  async getRechargePlans(@Query('provider') provider: string) {
    return this.billsService.getRechargePlans(provider || 'Jio');
  }

  @Post('pay')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Pay utility bill or execute mobile recharge' })
  async payBill(@Body() body: { billId: string; mpin: string }) {
    return this.billsService.payBill(body.billId, body.mpin);
  }

  @Post('toggle-autopay')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Schedule/Cancel recurring AutoPay' })
  async toggleAutoPay(@Body() body: { billId: string; enable: boolean }) {
    return this.billsService.toggleAutoPay(body.billId, body.enable);
  }
}
