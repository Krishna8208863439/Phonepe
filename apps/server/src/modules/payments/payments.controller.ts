import { Controller, Get, Post, Body, Query, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PaymentsService, PaymentPayload } from './payments.service';

@ApiTags('Payments & Transactions')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('pay')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Process real-time UPI transaction with AI fraud verification' })
  async pay(@Body() body: PaymentPayload) {
    return this.paymentsService.executePayment(body);
  }

  @Post('generate-qr')
  @ApiOperation({ summary: 'Generate dynamic or static UPI QR payload' })
  async generateQr(@Body() body: { upiId: string; name: string; amount?: number; note?: string }) {
    return this.paymentsService.generateQrCode(body.upiId, body.name, body.amount, body.note);
  }

  @Post('parse-qr')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Decode scanned QR payload' })
  async parseQr(@Body() body: { qrString: string }) {
    return this.paymentsService.parseQrPayload(body.qrString);
  }

  @Get('transactions')
  @ApiOperation({ summary: 'Get transaction history with filtering & search' })
  async getTransactions(@Query('search') search?: string, @Query('category') category?: string) {
    return this.paymentsService.getTransactions(search, category);
  }

  @Post('split-bill')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Split bill among friends and send collect requests' })
  async splitBill(@Body() body: { totalAmount: number; participantUpis: string[]; note: string }) {
    return this.paymentsService.splitBill(body.totalAmount, body.participantUpis, body.note);
  }

  @Get('receipt/:txId')
  @ApiOperation({ summary: 'Generate official NPCI receipt payload for transaction' })
  async getReceipt(@Param('txId') txId: string) {
    return this.paymentsService.generateReceiptData(txId);
  }
}
