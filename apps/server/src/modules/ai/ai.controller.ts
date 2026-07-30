import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AiService, FraudCheckPayload } from './ai.service';

@ApiTags('AI Intelligence Suite')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('evaluate-fraud')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Real-time AI Fraud Detection & Risk Scoring' })
  async evaluateFraud(@Body() body: FraudCheckPayload) {
    return this.aiService.evaluateTransactionRisk(body);
  }

  @Post('voice-command')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Parse voice commands into structured transaction intents' })
  async parseVoiceCommand(@Body() body: { transcript: string }) {
    return this.aiService.parseVoiceCommand(body.transcript);
  }

  @Get('spending-insights')
  @ApiOperation({ summary: 'Fetch AI-powered spending analytics & smart budget insights' })
  async getSpendingInsights() {
    return this.aiService.getSpendingAnalytics('usr_88392104921');
  }
}
