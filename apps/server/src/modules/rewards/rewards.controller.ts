import { Controller, Get, Post, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RewardsService } from './rewards.service';

@ApiTags('Rewards & Gamification')
@Controller('rewards')
export class RewardsController {
  constructor(private readonly rewardsService: RewardsService) {}

  @Get('my-cards')
  @ApiOperation({ summary: 'Fetch user scratch cards and total earned rewards' })
  async getRewards() {
    return this.rewardsService.getRewards('usr_88392104921');
  }

  @Post('scratch/:cardId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reveal scratch card reward content' })
  async scratchCard(@Param('cardId') cardId: string) {
    return this.rewardsService.scratchCard(cardId);
  }

  @Post('claim-daily')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Claim daily login reward bonus' })
  async claimDailyReward() {
    return this.rewardsService.claimDailyReward('usr_88392104921');
  }
}
