import { Module } from '@nestjs/common';
import { DatabaseModule } from './database.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './feature/auth/auth.module';
import { UserModule } from './feature/user/user.module';
import { TaskModule } from './feature/task/task.module';
import { CommentModule } from './feature/comment/comment.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    AuthModule,
    UserModule,
    TaskModule,
    CommentModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
