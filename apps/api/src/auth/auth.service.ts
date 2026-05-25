import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../prisma/prisma.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private readonly bcryptRounds = 12;

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async signup(signupDto: SignupDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: signupDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email address already registered');
    }

    const passwordHash = await bcrypt.hash(signupDto.password, this.bcryptRounds);

    const user = await this.prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          email: signupDto.email,
          passwordHash,
          name: signupDto.name,
          authProvider: 'EMAIL',
        },
      });

      // Create default user settings
      await tx.userSettings.create({
        data: {
          userId: newUser.id,
          currency: 'INR',
          timezone: 'Asia/Kolkata',
          emailNotifications: true,
          pushNotifications: true,
          reminderDaysBefore: 3,
        },
      });

      return newUser;
    });

    const tokens = await this.generateTokenPair(user.id, user.email);
    await this.storeRefreshToken(user.id, tokens.refreshToken);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      ...tokens,
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email },
    });

    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const tokens = await this.generateTokenPair(user.id, user.email);
    await this.storeRefreshToken(user.id, tokens.refreshToken);

    return tokens;
  }

  async refreshTokens(userId: string, email: string, refreshToken: string) {
    const storedSession = await this.prisma.session.findUnique({
      where: { refreshToken },
    });

    if (!storedSession || storedSession.userId !== userId) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    if (new Date() > storedSession.expiresAt) {
      await this.prisma.session.delete({ where: { refreshToken } });
      throw new UnauthorizedException('Refresh token expired');
    }

    // Generate new pair and rotate session
    const tokens = await this.generateTokenPair(userId, email);

    await this.prisma.$transaction([
      this.prisma.session.delete({ where: { refreshToken } }),
      this.prisma.session.create({
        data: {
          userId,
          refreshToken: tokens.refreshToken,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        },
      }),
    ]);

    return tokens;
  }

  async logout(refreshToken: string) {
    try {
      await this.prisma.session.delete({
        where: { refreshToken },
      });
      return { success: true };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async forgotPassword(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user || user.authProvider !== 'EMAIL') {
      return { success: true };
    }

    const resetToken = uuidv4();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await this.prisma.resetToken.create({
      data: {
        userId: user.id,
        token: resetToken,
        expiresAt,
      },
    });

    const resetUrl = `http://localhost:3000/reset-password?token=${resetToken}&email=${email}`;

    try {
      const { Resend } = require('resend');
      const resendApiKey = process.env.RESEND_API_KEY;
      if (resendApiKey) {
        const resend = new Resend(resendApiKey);
        await resend.emails.send({
          from: 'SubTrack <noreply@subtrack.app>',
          to: email,
          subject: 'Reset your SubTrack password',
          html: `
            <h2>Password Reset Request</h2>
            <p>Click the link below to reset your password:</p>
            <a href="${resetUrl}">Reset Password</a>
            <p>This link expires in 1 hour.</p>
            <p>If you didn't request this, please ignore this email.</p>
          `,
        });
      } else {
        console.log(`🔑 PASSWORD RESET LINK: ${resetUrl}`);
      }
    } catch {
      console.log(`🔑 PASSWORD RESET LINK (email failed): ${resetUrl}`);
    }

    return { success: true };
  }

  async resetPassword(token: string, newPassword: string) {
    if (!token) {
      throw new BadRequestException('Invalid reset token');
    }

    const resetTokenRecord = await this.prisma.resetToken.findUnique({
      where: { token },
    });

    if (!resetTokenRecord) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    if (resetTokenRecord.usedAt) {
      throw new BadRequestException('Reset token has already been used');
    }

    if (new Date() > resetTokenRecord.expiresAt) {
      throw new BadRequestException('Reset token has expired');
    }

    const passwordHash = await bcrypt.hash(newPassword, this.bcryptRounds);

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: resetTokenRecord.userId },
        data: { passwordHash },
      }),
      this.prisma.resetToken.update({
        where: { id: resetTokenRecord.id },
        data: { usedAt: new Date() },
      }),
      this.prisma.session.deleteMany({
        where: { userId: resetTokenRecord.userId },
      }),
    ]);

    return { success: true };
  }

  private async generateTokenPair(userId: string, email: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { sub: userId, email },
        {
          secret: this.configService.get<string>('JWT_SECRET'),
          expiresIn: this.configService.get<string>('JWT_EXPIRES_IN') || '15m',
        },
      ),
      this.jwtService.signAsync(
        { sub: userId, email },
        {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
          expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') || '7d',
        },
      ),
    ]);

    return { accessToken, refreshToken };
  }

  private async storeRefreshToken(userId: string, refreshToken: string) {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    await this.prisma.session.create({
      data: {
        userId,
        refreshToken,
        expiresAt,
      },
    });
  }
}
