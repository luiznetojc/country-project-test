import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common'
import { timingSafeEqual } from 'crypto'
import type { Request } from 'express'

const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS']

function safeEqual(a: string, b: string): boolean {
    const bufferA = Buffer.from(a)
    const bufferB = Buffer.from(b)
    return bufferA.length === bufferB.length && timingSafeEqual(bufferA, bufferB)
}

@Injectable()
export class CsrfGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<Request & { user?: { csrf?: string } }>()

        if (SAFE_METHODS.includes(request.method)) {
            return true
        }

        const headerToken = request.headers['x-csrf-token']
        const expectedToken = request.user?.csrf

        if (typeof headerToken !== 'string' || !expectedToken || !safeEqual(headerToken, expectedToken)) {
            throw new ForbiddenException('CSRF token inválido ou ausente')
        }

        return true
    }
}