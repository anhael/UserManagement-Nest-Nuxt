import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { MessageModule } from './message/message.module';
import { ChaineMessageModule } from './chaine-message/chaine-message.module';
import { ChaineMessageOnUserModule } from './chaine-message-on-user/chaine-message-on-user.module';

@Module({
  imports: [ UserModule, AuthModule, ConfigModule.forRoot({
    isGlobal: true
  }), MessageModule, ChaineMessageModule, ChaineMessageOnUserModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
