import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'
import type { Request } from 'express'                                 
import { UsersService } from '../users/users.service.js'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly usersService: UsersService) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([                
                (req: Request) => req?.cookies?.access_token ?? null
            ]),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET!
        })
    }

    async validate(payload: { sub: number; email: string; csrf: string }) {   
        const user = await this.usersService.findById(payload.sub)

        if (!user) {
            throw new UnauthorizedException()
        }

        return { userId: user.id, email: user.email, role: user.role, csrf: payload.csrf }   
    }
}