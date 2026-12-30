import { Controller, Post, Get, Body, Req, Res, UseGuards, HttpCode, HttpStatus } from '@nestjs/common'
import type { Request, Response } from 'express'
import { AuthService } from './auth.service.js'
import { LoginDto } from './dto/login.dto.js'
import { JwtAuthGuard } from './jwt-auth.guard.js'

interface AuthenticatedRequest extends Request {
    user: { userId: number; email: string; role: string; csrf: string }
}

const COOKIE_NAME = 'access_token'

const cookieOptions = {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 1000,
    path: '/'
}

@Controller()
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: Response) {
        const { token, csrfToken, user } = await this.authService.login(loginDto)

        res.cookie(COOKIE_NAME, token, cookieOptions)

        return { csrfToken, user }
    }

    @Post('auth/logout')
    @HttpCode(HttpStatus.OK)
    logout(@Res({ passthrough: true }) res: Response) {
        res.clearCookie(COOKIE_NAME, cookieOptions)
        return { message: 'Sessão encerrada' }
    }

    @UseGuards(JwtAuthGuard)
    @Get('auth/me')
    me(@Req() req: AuthenticatedRequest) {
        return this.authService.me(req.user.userId, req.user.csrf)
    }
}