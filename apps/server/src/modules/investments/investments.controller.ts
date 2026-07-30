import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { InvestmentsService } from './investments.service';

@ApiTags('Wealth & Investments')
@Controller('investments')
export class InvestmentsController {
  constructor(private readonly investmentsService: InvestmentsService) {}

  @Get('portfolio')
  @ApiOperation({ summary: 'Get total portfolio valuation & asset breakdown' })
  async getPortfolio() {
    return this.investmentsService.getPortfolio('usr_88392104921');
  }

  @Post('buy-gold')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Instant purchase of 24K Digital Gold' })
  async buyGold(@Body() body: { amount: number }) {
    return this.investmentsService.buyGold('usr_88392104921', body.amount);
  }

  @Post('start-sip')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Register automated Mutual Fund SIP' })
  async startSip(@Body() body: { fundName: string; monthlyAmount: number; sipDate: number }) {
    return this.investmentsService.startSip('usr_88392104921', body.fundName, body.monthlyAmount, body.sipDate);
  }
}
