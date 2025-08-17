import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategies/jwt.strategy';
import { PrismaProvideerService } from 'src/prisma_provideer/prisma_provideer.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService ,JwtStrategy, PrismaProvideerService],  
    imports: [
    ConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),

    //configurar el jwt
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {

        return {
          secret: configService.get('JWT_SECRET'),
          signOptions: {
            expiresIn: '3h'
          }

        }
      }
    })

  ],

    exports: [JwtStrategy, PassportModule, JwtModule]
})
export class AuthModule {}
