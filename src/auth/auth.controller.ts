import { Controller, Post, Body, Get, UseGuards, Request, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('admin/login')
  async login(@Body() loginDto: { email: string; password: string }) {
    const staff = await this.authService.validateStaff(loginDto.email, loginDto.password);
    return this.authService.login(staff);
  }

  @Get('admin/me')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Request() req) {
    return req.user;
  }

  @Post('admin/change-password')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  async changePassword(
    @Request() req,
    @Body() body: { currentPassword: string; newPassword: string },
  ) {
    await this.authService.changePassword(req.user.sub ?? req.user.id, body.currentPassword, body.newPassword);
    return { message: 'Password changed successfully' };
  }

  @Post('admin/validate')
  async validateToken(@Body() body: { token: string }) {
    const user = await this.authService.validateToken(body.token);
    if (!user) {
      throw new Error('Invalid token');
    }
    return { user };
  }
}
