import { join } from 'path'
import { randomUUID } from 'crypto'
import { diskStorage } from 'multer'
import { BadRequestException } from '@nestjs/common'
import type { Request } from 'express'

export const UPLOADS_DIR = join(process.cwd(), 'uploads')
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const ALLOWED_TYPES: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
}

export const imageUploadOptions = {
    storage: diskStorage({
        destination: UPLOADS_DIR,
        filename: (
            req: Request,
            file: Express.Multer.File,
            cb: (error: Error | null, filename: string) => void
        ) => {
            cb(null, `${randomUUID()}${ALLOWED_TYPES[file.mimetype]}`)
        }
    }),
    limits: { fileSize: MAX_IMAGE_SIZE },
    fileFilter: (
        req: Request,
        file: Express.Multer.File,
        cb: (error: Error | null, acceptFile: boolean) => void
    ) => {
        if (!ALLOWED_TYPES[file.mimetype]) {
            return cb(new BadRequestException('Formato inválido. Envie uma imagem JPG, PNG ou WEBP'), false)
        }
        cb(null, true)
    }
}