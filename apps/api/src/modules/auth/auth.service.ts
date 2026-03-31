import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcrypt';
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { DbService } from '../../common/db.service';

@Injectable()
export class AuthService {
  constructor(private readonly db: DbService) {}

  private signTokens(userId: string, role: 'user' | 'support' | 'superadmin' = 'user') {
    const accessToken = jwt.sign(
      { sub: userId, role },
      process.env.JWT_ACCESS_SECRET ?? 'dev_access_secret',
      {
        expiresIn: '15m',
      },
    );
    const refreshToken = jwt.sign({ sub: userId }, process.env.JWT_REFRESH_SECRET ?? 'dev_refresh_secret', {
      expiresIn: '30d',
    });
    return { accessToken, refreshToken };
  }

  async register(payload: { username: string; email: string; password: string }) {
    if (!/^[a-z0-9]+$/.test(payload.username)) {
      throw new BadRequestException('Username must contain only a-z and 0-9');
    }
    const duplicate = this.db.users.find(
      (user) => user.username === payload.username || user.email === payload.email,
    );
    if (duplicate) {
      throw new BadRequestException('Username or email already used');
    }
    const passwordHash = await bcrypt.hash(payload.password, 10);
    const user = this.db.createUser({
      username: payload.username,
      email: payload.email,
      passwordHash,
    });
    return { message: 'User registered', userId: user.id };
  }

  async login(payload: { login: string; password: string; captchaToken?: string }) {
    const user = this.db.users.find((item) => item.username === payload.login || item.email === payload.login);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (user.captchaRequired && payload.captchaToken !== 'passed') {
      throw new BadRequestException('Captcha required');
    }
    const ok = await bcrypt.compare(payload.password, user.passwordHash);
    if (!ok) {
      user.failedLoginAttempts += 1;
      if (user.failedLoginAttempts >= 3) {
        user.captchaRequired = true;
      }
      throw new UnauthorizedException('Invalid credentials');
    }
    user.failedLoginAttempts = 0;
    user.captchaRequired = false;
    const tokens = this.signTokens(user.id);
    return { message: 'User logged in', ...tokens, userStatus: user.status };
  }

  async refresh(refreshToken: string) {
    try {
      const data = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET ?? 'dev_refresh_secret') as {
        sub: string;
      };
      return { message: 'Token refreshed', ...this.signTokens(data.sub) };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(refreshToken: string) {
    return { message: 'Logged out', refreshToken };
  }

  async forgotPassword(email: string) {
    const user = this.db.users.find((item) => item.email === email);
    if (!user) {
      return { message: 'Reset token sent' };
    }
    const rawToken = crypto.randomBytes(24).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    this.db.passwordResetTokens.push({
      userId: user.id,
      tokenHash,
      expiresAt: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
    });
    return { message: 'Reset token sent', token: rawToken };
  }

  async resetPassword(token: string, newPassword: string) {
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const record = this.db.passwordResetTokens.find(
      (item) => item.tokenHash === tokenHash && new Date(item.expiresAt).getTime() > Date.now(),
    );
    if (!record) {
      throw new BadRequestException('Invalid or expired token');
    }
    const user = this.db.users.find((item) => item.id === record.userId);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    user.passwordHash = await bcrypt.hash(newPassword, 10);
    this.db.passwordResetTokens = this.db.passwordResetTokens.filter((item) => item.tokenHash !== tokenHash);
    return { message: 'Password updated' };
  }
}
