import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import bcrypt from 'bcrypt';
import { DbService } from '../../common/db.service';

@Injectable()
export class UsersService {
  constructor(private readonly db: DbService) {}

  async getProfile(userId?: string) {
    const user = (userId && this.db.users.find((item) => item.id === userId)) ?? this.db.users[0];
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      status: user.status,
    };
  }

  async changePassword(userId: string | undefined, payload: { currentPassword: string; newPassword: string }) {
    const user = (userId && this.db.users.find((item) => item.id === userId)) ?? this.db.users[0];
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    const ok = await bcrypt.compare(payload.currentPassword, user.passwordHash);
    if (!ok) {
      throw new BadRequestException('Current password is invalid');
    }
    user.passwordHash = await bcrypt.hash(payload.newPassword, 10);
    return { message: 'Password changed' };
  }
}
