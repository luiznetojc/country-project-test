import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import cookieParser from 'cookie-parser'                 
import { AppModule } from './app.module.js'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)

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