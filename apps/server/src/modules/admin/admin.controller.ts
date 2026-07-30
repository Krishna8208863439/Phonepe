import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AdminService } from './admin.service';

@ApiTags('Admin Operations')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get enterprise system health, volume, fraud alerts, and bank statuses' })
  async getDashboard() {
    return this.adminService.getDashboardOverview();
  }

  @Post('resolve-dispute')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Resolve customer transaction dispute' })
  async resolveDispute(@Body() body: { disputeId: string; resolution: 'REFUND_USER' | 'REJECT_DISPUTE'; note: string }) {
    return this.adminService.resolveDispute(body.disputeId, body.resolution, body.note);
  }
}
