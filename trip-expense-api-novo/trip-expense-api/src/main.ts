import { NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import { ValidationPipe } from '@nestjs/common'
import cookieParser from 'cookie-parser'                 
import { AppModule } from './app.module.js'
import { UPLOADS_DIR } from './trips/uploads.js' 

async function bootstrap() {
    const app = await NestFactory.create<NestExpressApplication>(AppModule)
    app.useStaticAssets(UPLOADS_DIR, { prefix: '/uploads/' })
    
    app.use(cookieParser())                              

    app.enableCors({                                     
        origin: 'http://localhost:5173',
        credentials: true
    })

    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true
    }))

    await app.listen(3000)
}
bootstrap()