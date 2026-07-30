import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AuthService } from './auth.service';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('request-otp')
  @ApiOperation({ summary: 'Send login OTP to mobile number' })
  async requestOtp(@Body() body: { phone: string }) {
    return this.authService.requestOtp(body.phone);
  }

  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify OTP and issue JWT tokens' })
  async verifyOtp(@Body() body: { phone: string; otp: string }) {
    return this.authService.verifyOtp(body.phone, body.otp);
  }

  @Post('google')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Authenticate with Google OAuth payload' })
  async googleAuth(@Body() body: { credentialToken: string }) {
    return this.authService.googleAuth(body.credentialToken);
  }

  @Post('verify-biometric')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify hardware biometric signature' })
  async verifyBiometric(@Body() body: { userId: string; biometricPayload: string }) {
    return this.authService.verifyBiometric(body.userId, body.biometricPayload);
  }
}
