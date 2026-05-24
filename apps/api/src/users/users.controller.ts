import { Controller, Get, Body, Patch, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getProfile(@Req() req: any) {
    return req.user;
  }

  @Patch('me')
  updateProfile(@Req() req: any, @Body() updateData: { name?: string; avatarUrl?: string }) {
    return this.usersService.update(req.user.id, updateData);
  }
}
