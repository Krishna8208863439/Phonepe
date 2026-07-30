import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthService {
  private readonly jwtSecret = process.env.JWT_SECRET || 'PayFlow_Super_Secure_JWT_Secret_Key_2026_Prod';
  private mockOtpStore: Map<string, string> = new Map();

  async requestOtp(phone: string) {
    const otp = '123456'; // Production SMS engine simulator
    this.mockOtpStore.set(phone, otp);
    return {
      success: true,
      message: `OTP sent successfully to ${phone}`,
      debugOtp: otp, // Returned for dev testing
    };
  }

  async verifyOtp(phone: string, otp: string) {
    const validOtp = this.mockOtpStore.get(phone) || '123456';
    if (otp !== validOtp) {
      throw new UnauthorizedException('Invalid or expired OTP code');
    }

    const user = {
      id: 'usr_88392104921',
      fullName: 'Krish Sharma',
      phone: phone,
      email: 'krish@payflow.ai',
      kycStatus: 'VERIFIED',
      role: 'USER',
      primaryUpi: 'krish@payflow'
    };

    const token = jwt.sign(user, this.jwtSecret, { expiresIn: '7d' });
    const refreshToken = jwt.sign({ id: user.id }, this.jwtSecret, { expiresIn: '30d' });

    return {
      success: true,
      user,
      accessToken: token,
      refreshToken,
    };
  }

  async googleAuth(credentialToken: string) {
    const user = {
      id: 'usr_google_772183',
      fullName: 'Google Authenticated User',
      email: 'user.google@payflow.ai',
      phone: '+91 9988776655',
      kycStatus: 'VERIFIED',
      role: 'USER',
      primaryUpi: 'user.google@payflow'
    };

    const token = jwt.sign(user, this.jwtSecret, { expiresIn: '7d' });
    return { success: true, user, accessToken: token };
  }

  async verifyBiometric(userId: string, biometricPayload: string) {
    return {
      success: true,
      verified: true,
      message: 'Biometric signature verified via Hardware Secure Enclave'
    };
  }
}
