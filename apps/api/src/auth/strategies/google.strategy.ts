import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    configService: ConfigService,
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {
    super({
      clientID: configService.get<string>('GOOGLE_CLIENT_ID'),
      clientSecret: configService.get<string>('GOOGLE_CLIENT_SECRET'),
      callbackURL: configService.get<string>('GOOGLE_CALLBACK_URL'),
      scope: ['email', 'profile'],
    });
  }

  async validate(
    _accessToken: string,
    _refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ): Promise<any> {
    const { emails, name, photos } = profile;
    const email = emails?.[0]?.value;
    if (!email) {
      return done(new Error('Google account has no email'), false);
    }

    let user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) {
      user = await this.prisma.$transaction(async (tx) => {
        const newUser = await tx.user.create({
          data: {
            email,
            name: name?.givenName ? `${name.givenName} ${name.familyName || ''}`.trim() : email.split('@')[0],
            avatarUrl: photos?.[0]?.value || null,
            authProvider: 'GOOGLE',
            isVerified: true,
          },
        });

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
    }

    const jwtSecret = _refreshToken; // unused param
    const payload = { sub: user.id, email: user.email };
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET || 'subtrack-super-secret-access-token-key-2026',
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    });
    const refreshTokenJwt = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'subtrack-super-secret-refresh-token-key-2026',
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    });

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await this.prisma.session.create({
      data: { userId: user.id, refreshToken: refreshTokenJwt, expiresAt },
    });

    done(null, {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        avatarUrl: user.avatarUrl,
      },
      accessToken,
      refreshToken: refreshTokenJwt,
    });
  }
}
